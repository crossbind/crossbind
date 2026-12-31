// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Italian, keyed by its English.
export default {
    Configuration: 'Configurazione',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Imposta i valori predefiniti della build in crossbind.config.js o crossbind.config.mjs nella radice del progetto.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Imposta i valori predefiniti della build in `crossbind.config.js` o `crossbind.config.mjs` nella radice del progetto. Il file esporta un oggetto. Le opzioni di runtime appartengono a [initNative](/reference/js/init-native/).',
    'A browser project': 'Un progetto per browser',
    'Project and extensions': 'Progetto ed estensioni',
    'Base name for files. Defaults to the package name without its scope.':
        'Nome base dei file. Predefinito: il nome del pacchetto senza il suo scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Un array di descrittori di estensione o una funzione di `{ platform }` che ne restituisce uno. Importa il pacchetto e chiama la sua esportazione predefinita con le sue opzioni.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nomi delle estensioni da escludere, per esempio `['deb', 'zip']`. Un pacchetto richiesto può rendere non valida questa selezione.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Cambia le [impostazioni di una libreria](/reference/config/overrides/) per nome dell’estensione.',
    Directories: 'Directory',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Una cartella o un elenco di cartelle con sorgenti nativi. I percorsi sono relativi al progetto.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Cartella per i file finiti. Predefinita: `dist`. Usa `release` per un’app il cui strumento web scrive in `dist`. Le due directory devono essere separate, anche attraverso collegamenti simbolici.',
    'C++ sources': 'Sorgenti C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Fornisci all’[estensione C++](/reference/extension-options/cpp/) le directory aggiuntive, per esempio `cpp({ headerDir: ['include'] })`.",
    Targets: 'Target',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Un nome o un elenco. Le scelte integrate comprendono `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` e `wasi-http`. Le estensioni possono aggiungere output come `app` e `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Elenco di piattaforme. Usa `host` per questa macchina o scegli `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` o `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Un’architettura, un array o una funzione che seleziona le architetture. Un’app macOS combina arm64 e x64 per impostazione predefinita.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Seleziona `st` o `mt`, o un array, per gli output che consentono la scelta.',
    'Settings that vary by target': 'Impostazioni che variano con il target',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Le impostazioni seguenti accettano anche funzioni del target. Restituire `null` o `undefined` lascia l’impostazione al suo valore predefinito per quel target. Dai a un’impostazione letterale un valore del tipo dichiarato.',
    'List of compiler arguments for project sources.':
        'Elenco di argomenti del compilatore per i sorgenti del progetto.',
    'List of linker arguments.': 'Elenco di argomenti del linker.',
    'Map environment names to string values.': 'Associa nomi di ambiente a valori stringa.',
    'Map data files to their destinations in the build.': 'Associa i file di dati alle loro destinazioni nella build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nomi o prefissi che terminano con `*` da inoltrare ai programmi WASI. Solo il progetto dell’applicazione può abilitare ogni variabile con `['*']`.",
    'Apps and stores': 'App e store',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Scegli uno strumento per nome quando più strumenti hanno file di configurazione. Per una build personalizzata, indica un array di comando come `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Elenco dei nomi degli store da usare per impostazione predefinita nei comandi di caricamento, rilascio e store.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Un valore esplicito di `page` si applica a tutti gli output di pagina. Omettilo per consentire a ogni output statico di usare la propria `source` insieme al bundler. In `files`, elenca percorsi relativi esatti con nomi ASCII stabili e senza spazi.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'L’estensione di output dichiara ciò che produce. Imposta l’identità e le opzioni di visualizzazione dell’app su [app()](/reference/app/window/). Imposta l’archivio e i dettagli della ricetta di una libreria su [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Usa l’[estensione QuickJS](/extensions/quickjs/) per compilare un eseguibile in modalità release su macOS o per Linux su ARM64. Specifica un file Rust, un file di intestazione C++ con le dichiarazioni nel namespace `quickjs_api` o entrambi. Questo esempio usa Rust su un Mac con chip Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Lo script stampa `42`. Ogni script viene eseguito nel proprio contesto. Per il C++, aggiungi l’opzione `header` a `quickjs()` ed elenca le cartelle dei sorgenti in `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS esegue le operazioni delle promesse in coda. Al livello principale, `await` deve completarsi senza eventi esterni.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Per salvare l’archivio dei sorgenti di QuickJS, imposta `CROSSBIND_QUICKJS_CACHE` sul percorso assoluto di una directory esterna a `node_modules`. Il percorso predefinito è `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'L’[estensione Lambda](/extensions/lambda/) crea un pacchetto di `index.mjs` con `index.handler` come punto di ingresso. Usa `handler` per scegliere un altro file sorgente. Ometti `prebuilt` per [compilare dai sorgenti](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Per Lambda e Vercel, `prebuilt` indica una cartella relativa alla radice del progetto. Per ogni `{arch}`, includi `<name>.linux-<arch>.node`, `<name>.native.cjs` e gli eventuali file in `data/`. Sostituisci `<name>` con il nome del progetto.',
    'Lambda and Vercel dependencies': 'Dipendenze di Lambda e Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Nelle dipendenze installate, la build raggruppa il codice JavaScript e i dati JSON caricati da `import` o `require` con percorsi letterali. `#imports` deve puntare a file dello stesso pacchetto. Il codice del progetto non può importare file `.json` con percorsi relativi.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Usa `runtimePackages` per i pacchetti che leggono file in fase di esecuzione, calcolano percorsi per `require` o usano `__dirname` o `__filename`. Associa a ogni dipendenza diretta percorsi relativi al pacchetto. La build include automaticamente `package.json` e sostituisce `{arch}` con l’architettura di destinazione.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Per un file JSON in `runtimePackages`, usa `with { type: \'json\' }` nell’import ESM. JSON esporta solo `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Solo i gestori compilati con `prebuilt` possono importare i binding dal modulo virtuale `crossbind/native`. Node.js non può caricarlo direttamente. Questi esempi usano un addon che esporta `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'L’[estensione Vercel](/extensions/vercel/) prepara l’esportazione predefinita di `serve.mjs` per il runtime Node.js. Imposta `handler` per cambiare il file sorgente. Ogni architettura ha una cartella Build Output API v3 distinta.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'L’[estensione Raspberry Pi](/extensions/raspberry-pi/) crea un pacchetto Debian per un’app in modalità chiosco a schermo intero su Linux ARM64. `labwc: true` scrive un frammento di configurazione in un file `.labwc` separato e lascia invariato l’avvio automatico. Se la tua app usa già un bundler, chiama `piDeb()` e imposta `without` su `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'In `piKiosk()`, usa la funzione sincrona `prepare(directory)` per modificare solo le copie elencate.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'L’[estensione FreeBSD](/extensions/freebsd/) usa Clang su FreeBSD amd64. Per la compilazione incrociata, aggiungi `clang`, `clang++` e `ld.lld` a `PATH`. Imposta `CROSSBIND_FREEBSD_SYSROOT` o l’opzione `sysroot` sul percorso assoluto del sistema base FreeBSD 14.4 amd64 estratto.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'L’[estensione Fastly](/extensions/fastly/) crea in locale un pacchetto contenente un gestore HTTP. Usa lo stesso nome di progetto in `fastly.toml`. Un modulo Wasm precompilato deve esportare `_start` e importare `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'La build scarica gli archivi mancanti e ne verifica gli hash prima di eseguire `Fastly CLI 18.0.0` e, per C++, `WASI SDK 35`. Per Rust scarica anche la libreria standard di `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Esegui `npx crossbind build` per creare `handler.tar.gz`. Per compilare dai sorgenti, scegli `fastly-cpp` per `main.cpp` oppure `fastly-rust` per `main.rs` insieme a `Cargo.toml` e `Cargo.lock`. Puoi modificare questi percorsi con `cpp` o `rust`. Elenca i file sorgente aggiuntivi in `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` richiede Rust 1.99.1. Per cambiare la directory della cache predefinita `~/.crossbind/cache/fastly`, assegna un percorso assoluto a `CROSSBIND_FASTLY_CACHE`. Con `CROSSBIND_FASTLY_OFFLINE=1`, la compilazione si interrompe se manca un archivio e Cargo usa `--frozen`.',
    'Browser extensions': 'Estensioni del browser',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'Il [pacchetto per le estensioni del browser](/extensions/web-extension/) copia da `source` i file che indichi. Includi un popup e un service worker per Manifest V3. Firefox usa il worker come script in background. Dichiara quali dati raccoglie effettivamente la tua estensione.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Per Chrome e Firefox, aggiungi `zip` al `PATH`. Tutti e tre i browser usano il profilo offline. Imposta `connect-src \'self\'` e `script-src \'self\' \'wasm-unsafe-eval\'` esattamente come nell’esempio.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Esegui `npx crossbind build` per creare i due file ZIP e un archivio del codice sorgente per Firefox. Su macOS con Xcode, importa anche `safari`, aggiungi `safari` a `output` e la chiamata seguente a `extensions`. Inserisci un’immagine PNG di 1024 × 1024 pixel nella radice del progetto. Le app per macOS e iOS vengono generate entrambe senza firma.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Tutte e tre le estensioni possono modificare le copie dei file e il manifest in `prepare(directory, context, manifest)`. Restituisci `{ files: [...] }` con l’elenco dei nuovi file.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'L’[estensione Figma](/extensions/figma/) copia i file elencati in `figma/`. In `src/manifest.json`, imposta `main` su `code.js` e `ui` su `ui.html`. Inserisci `new Uint8Array([/* crossbind.wasm */])` una sola volta nello script dell’interfaccia.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'L’[estensione Obsidian](/extensions/obsidian/) usa il valore di `id` in `manifest.json` come nome della cartella del plugin. Inserisci `new Uint8Array([/* crossbind.wasm */])` una sola volta in `main.js`. Rimuovi `styles.css` da `files` se non lo usi.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Per Figma e Obsidian, `wasm` accetta un percorso relativo a `root` o una funzione che riceve il contesto di build e restituisce un `Uint8Array` direttamente o tramite una Promise. Ometti `wasm` se lo script contiene già i byte.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'L’[estensione VS Code](/extensions/vscode/) usa l’eseguibile `vsce` disponibile nel `PATH` per creare due pacchetti VSIX. Prima crea i bundle degli script indicati da `main` e `browser` in `package.json`. Ogni pacchetto comprende il proprio script e i file condivisi elencati in `files`. Indica i file aggiuntivi in `host` o `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Esegui la build su macOS o Linux con `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'Su macOS, l’[estensione Adobe UXP](/extensions/uxp/) legge un manifesto di Photoshop in versione 6. Imposta `host.app` su `PS`, `host.minVersion` su `24.2.0` o una versione successiva, `requiredPermissions.enableAddon` su `true` e `addon.name` su `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Associa ciascun percorso del plugin in `files` a un sorgente sotto `root`. Imposta `main` su `main.js`. Registra il modulo Node-API solo se è definita la macro `CROSSBIND_NODE_CHECK`. Esegui `npx crossbind build` per creare `dist/counter.node` per i test locali. Se le intestazioni di Node si trovano altrove, imposta `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Per Photoshop, seleziona `uxp` e indica in `UXP_HYBRID_SDK` il percorso dell’SDK estratto. In alternativa, sostituisci `cpp`, `headers` e `rust` con `prebuilt: "counter.uxpaddon"`. Il plugin locale in `dist/<id>/` include `mac/<arch>/counter.uxpaddon`. Il pacchetto `.ccx` va creato separatamente.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` verifica il codice nativo in Node.js. Verifica il plugin separatamente in Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'L’[estensione TV](/extensions/tv/) crea pacchetti per Samsung e LG a partire dalla stessa pagina. Metti `config.xml`, `appinfo.json` e un’immagine PNG quadrata nella radice del progetto. Entrambi i manifest devono fare riferimento a `index.html` e `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Entrambi gli output accettano un percorso `manifest` personalizzato. Restituisci `{ files: [...] }` da `prepare(directory, context)` per le risorse generate. In Tizen, `archive` specifica il nome del file del widget.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Con `source: null`, webOS riutilizza la pagina selezionata in `page`. Elenca i file in `files` e ometti `exclude` in `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Il widget Tizen senza firma richiede `zip` e `unzip`. Il pacchetto IPK di webOS richiede `ares-package` e il profilo `tv` in `ares-config`. Esegui `npx crossbind build` per creare entrambi gli archivi.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Per Android TV e Wear OS, imposta `ANDROID_HOME` sul percorso di un SDK con la piattaforma 36, Build Tools 37.0.0 e NDK 30.0.16248370. Installa JDK 17 o successivo e Gradle 9.8.1. Gradle funziona offline e richiede le dipendenze nella cache. Verifica gli strumenti con `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'Su macOS o Linux, esegui una volta online il comando per la tua destinazione. `prepare()` scarica le dipendenze di Gradle in `GRADLE_USER_HOME` (valore predefinito `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'In `main` includi `AndroidManifest.xml`, `java/`, `res/` e, se necessario, `assets/`. Usa il namespace Java come `id`. Elenca i sorgenti JNI in `cpp` e gli header aggiuntivi in `headers`. Il nome predefinito per `library` è `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Seleziona `arm64` una sola volta per compilare per entrambe le ABI. Ogni output genera `<name>-<output>.apk` e `<name>-<output>.aab` in `dist/`, firmati con una chiave di debug per i test.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Accanto a [`app()`](/guide/apps/#config), `androidTV({ banner })` dà all’app un pacchetto tutto suo per le TV. Il banner è un PNG da 320 × 180 con cui la TV mostra l’app.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` compila solo quel pacchetto: `<name>-android-tv.apk` e, con una chiave di caricamento, un `.aab`. Funziona a partire da Android 12 e contiene anche codice a 32 bit, l’unico che molte TV eseguono. Google Play lo riceve separatamente da quello del telefono, su un canale TV e con un proprio numero di build.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'Nel codice a 32 bit, `std::fstream` non si posiziona oltre i 2 GiB in un file e `std::filesystem::resize_file` non ingrandisce un file oltre quella dimensione: è un limite della libreria C++ dell’NDK. Per questi file usa `fopen` e `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Nella pagina, `takeArrows()` di `@crossbind/extension-android-tv/page` fa sì che le frecce del telecomando spostino il focus da un controllo all’altro. Su qualsiasi altro dispositivo non fa nulla.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Senza `app()`, l’estensione compila un’app TV dai tuoi sorgenti Android. Preparala una volta:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Questa si compila per ARMv7 e ARM64 a partire dall’API 31. Nel manifest, rendi `android.software.leanback` obbligatoria e `android.hardware.touchscreen` facoltativa. Dichiara un’activity con `LEANBACK_LAUNCHER` e un banner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'L’[estensione Wear OS](/extensions/wear-os/) compila per ARM64 e x64 a partire dall’API 33. Nel manifest, rendi `android.hardware.type.watch` obbligatoria, dichiara un’activity con `LAUNCHER` e imposta `com.google.android.wearable.standalone` su `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Su Mac, installa Xcode, gli SDK scelti e XcodeGen. Chiama `swiftui()` una sola volta per le tre piattaforme. Indica i file in `swift`, il sorgente in `cpp` e il bridging header in `header` con percorsi relativi a `root`. Usa `headers` per gli header aggiuntivi e `resources` per i file da copiare nella radice del bundle dell’app.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'La versione minima del sistema corrisponde per impostazione predefinita a quella di ciascun SDK. `deployment` la modifica per tutte le piattaforme. Elenca in `resources` singoli file con nomi univoci.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Se vuoi, imposta `rust` sulla directory di un crate `no_std` con un file `Cargo.lock`. Il file oggetto non deve contenere simboli irrisolti. Installa Rust nightly con `rust-src` e seleziona la toolchain con `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` scrive `Counter.app` e `lib<sdk>-arm64.a` in `dist/<platform>/<arch>/`. Le app per dispositivi sono prive di firma. Le app per il simulatore usano una firma ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'L’[estensione visionOS](/extensions/visionos/) usa `xros` per il dispositivo e `xrsimulator` per il simulatore.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'L’[estensione tvOS](/extensions/tvos/) usa `appletvos` per Apple TV e `appletvsimulator` per il simulatore.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'L’[estensione watchOS](/extensions/watchos/) usa `watchos` per Apple Watch e `watchsimulator` per il simulatore. Le build per dispositivi ARM64 richiedono watchOS 26.0 o successivo.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'L’[estensione HarmonyOS](/extensions/harmonyos/) prepara un modulo ARM64 in `dist/entry/` senza SDK. Ogni chiave di modulo assegna il nome a una libreria nativa. Importa `libcounter.so` e `librustcounter.so` in ArkTS. Il bridge riceve il nome del modulo tramite `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Integra `dist/entry/` in un modulo applicativo esistente.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Per compilare `dist/arm64-v8a/*.so`, seleziona `harmonyos-native` e imposta `OHOS_NDK_HOME` sulla directory `openharmony/native` dell’SDK. Rust richiede il target `aarch64-unknown-linux-ohos`. Imposta `OHOS_RUST_SYSROOT` se usi un sysroot personalizzato. Compila il pacchetto HAP separatamente in DevEco Studio. L’app deve includere la versione di `libc++_shared.so` corrispondente all’SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Per i test con Node-API 7, scegli l’output `harmonyos-node`, la piattaforma `macos` o `linux` e `arch: process.arch`. Usa `CROSSBIND_HARMONY_NODE` per selezionare il codice Node nel bridge. CMake 3.18 o versioni successive compilano `dist/host/*.node` per i test locali.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Installa l’[estensione Godot](/extensions/godot/) e i modelli di esportazione corrispondenti. Attiva il plugin crossbind in Godot. Per Gradle e [OpenXR](/reference/js/xr/#godot), mantieni l’impostazione predefinita `godot()` per esportare un APK ARM64 o un app bundle per Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Per i telefoni Android, questa configurazione include `arm64-v8a` e `x86_64`. Usa il modello APK standard, disattiva Gradle e assegna a `package/unique_name` un ID esplicito come `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Installa JDK 17 e `python3`. Imposta `ANDROID_HOME` sul percorso di un SDK con Build Tools 35 o successivo.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Le build di debug e le build di rilascio senza chiave di caricamento generano un APK firmato per i test. Per ottenere un APK e un AAB di rilascio, configura la [chiave di caricamento](/guide/google-play/#upload-key) e indica in `BUNDLETOOL_CLASSPATH` il JAR di bundletool e le sue dipendenze.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Per un AAB, usa Godot 4.6.3 con i modelli corrispondenti. La build richiede `targetSdkVersion` di almeno 36 e `compileSdkVersion` uguale o superiore.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Per una TV, mantieni `godot()` e imposta `arch: ['arm64', 'arm']`, perché molte TV eseguono solo codice a 32 bit. Nel preset, seleziona `arm64-v8a` e `armeabi-v7a`, usa la build Gradle, imposta `gradle_build/min_sdk` su `31` e attiva `package/show_in_android_tv`. Per Google Play, aggiungi un banner e `android.hardware.touchscreen` come facoltativa al manifest del modello di build Android del progetto.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Per altre destinazioni, modifica `platforms`. Le build macOS sono universali per impostazione predefinita. Su Windows e Linux ogni preset seleziona una sola architettura della CPU con `binary_format/architecture` (`x86_64` o `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux e Windows usano x64 per impostazione predefinita. Per ARM64 passa `-a arm64` e imposta `binary_format/architecture` su `arm64` nel preset. In un progetto con un preset per ogni CPU, `-a` sceglie il preset.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Su un Mac con Xcode, imposta `application/export_project_only=true` e `application/bundle_identifier` nel preset iOS. La build per il dispositivo genera un archivio `.xcarchive` non firmato e quella per il simulatore un’app `.app` non firmata.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Il modello per il simulatore iOS in Godot 4.6.1 contiene solo `x86_64`. Un simulatore `arm64` richiede un modello e una GDExtension compatibili.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Le dipendenze Rust richiedono un modello per simulatore `arm64`. Usa `-a device` per creare solo l’archivio per il dispositivo.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'Su macOS, l’[estensione Unity](/extensions/unity/) crea un pacchetto di script C# e librerie native per Unity 6000.3. Ogni chiave di `libraries` dà il nome a una libreria. Indica un sorgente C++, un file Rust autonomo o una libreria `.dylib` per l’architettura del tuo Mac.',
    'The package `displayName` defaults to `assembly`.':
        'Il valore predefinito di `displayName` del pacchetto è `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Elenca i file di intestazione C++ aggiuntivi in `headers` e i test C# in `tests`. Esegui `npx crossbind build` per creare `dist/org.example.counter-1.0.0.tgz` con una firma ad hoc su `libcounter.dylib`. Per creare il pacchetto non serve Unity Editor.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'L’[estensione Unreal Engine](/extensions/unreal/) usa `zip` per raccogliere i sorgenti del plugin e le DLL Win64 precompilate in `Counter-Win64.zip`. Dichiara le DLL in `RuntimeDependencies` nelle regole di compilazione. La creazione del pacchetto non avvia UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'In `Counter.uplugin` imposta `FileVersion` su `3` e `SupportedTargetPlatforms` su `["Win64"]`. Dichiara un solo modulo `Runtime` di nome `Counter` e imposta `PlatformAllowList` su `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Su un Mac con chip Apple, l’[estensione Defold](/extensions/defold/) compila `libcounter.a` per `arm64-osx` senza invocare Extender. Il nome in `ext.manifest` deve coincidere con quello indicato in `DM_DECLARE_EXTENSION` nel bridge C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Indica un sorgente C++ in `cpp`, un file Rust autonomo in `rust` o entrambi. Per impostazione predefinita `library` prende il valore di `name`. Copia nel gioco solo una delle cartelle `dist/cpp/counter/` e `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'Su macOS, l’[estensione Cocos Creator](/extensions/cocos/) associa ogni destinazione in `files` a un sorgente in `root`. Raccoglie i file TypeScript, CMake e i sorgenti nativi in `Counter-Creator-3.8.7.zip` senza compilarli.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Ogni file sorgente deve contenere dati e occupare al massimo 1 MiB, con un limite complessivo di 32 MiB. Esporta prima il progetto macOS per creare `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Installa `zip` e `unzip`. Per aggiungere un archivio attendibile a un progetto esportato da Creator 3.8.7, chiama l’esportazione con nome `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Le modifiche locali vengono preservate.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'L’[estensione Steam Deck](/extensions/steam-deck/) usa `tar` su macOS o Linux per archiviare tutta la cartella `export/`. Fornisci un eseguibile Linux x64 collegato staticamente o con glibc. Escludi i collegamenti simbolici e riserva `launch.sh` allo script di avvio.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Sostituisci gli ID di esempio. L’archivio `.steam.tar.gz` include un’anteprima locale di SteamPipe. La build avviene senza accedere all’account né caricare file. Se l’app Linux x64 dichiara già il proprio eseguibile, mantieni il valore attuale di `output` e la chiamata a `steamDeck({ appId, depotId })` e ometti `deckGame()`.',
    'Type declarations': 'Dichiarazioni di tipo',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Usa `sync` o `promise` come stile delle dichiarazioni generate. Con `-sJSPI` in `linkFlags` è `promise` da solo.',
    'License metadata': 'Metadati della licenza',
    'Tag identifying the source revision in the license information.':
        'Tag che identifica la revisione dei sorgenti nelle informazioni di licenza.',
    'Runtime settings': 'Impostazioni di runtime',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Una build può avere come target più piattaforme alla volta. [Seleziona un output dalla riga di comando](/reference/cli/build/) per restringerla. Configura worker e file quando inizializzi il modulo.',
    none: 'nessun valore',
    App: 'App',
    Export: 'Esportazione',
};
