// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Italian, keyed by its English.
export default {
    Configuration: 'Configurazione',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Tutto ciò che crossbind.config.js può dichiarare e come si risolvono i suoi percorsi.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` sta nella radice del progetto e configura la build. Le opzioni di runtime vanno invece a `initNative(opts)`. Alla maggior parte dei progetti bastano le righe qui sotto.',
    'The minimum': 'Il minimo',
    'Always set paths.config': 'Imposta sempre paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'I percorsi relativi si risolvono a partire da questo file. Senza, una build avviata da un’altra cartella cerca i tuoi sorgenti nel posto sbagliato.',
    'Identity and extensions': 'Identità ed estensioni',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Dà il nome all’output, `lib<name>.a` e `<name>.xcframework`, e alle cartelle del browser `/opfs/<name>/` e `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'il nome del tuo pacchetto, altrimenti `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Librerie, sorgenti di pacchetti, linguaggi e le estensioni di un’app, ciascuna il `crossbind.extension.js` del suo pacchetto chiamato con le sue opzioni, che `crossbind add` installa ed elenca. Le librerie proprie di una libreria arrivano con essa, e una multithread rende la tua build `mt` ([Thread e worker](/guide/threads/#mt)). `cpp({ … })` espone a JavaScript i tuoi file di intestazione C e C++ ([sotto](#cpp)), `cargo({ … })` contiene i crate che `cargo:` importa e `conan({ … })` i pacchetti che `conan:` importa: vedi [Rust](/guide/rust/) e [Conan](/guide/conan/). Un’estensione può anche essere scritta nella configurazione stessa, come un oggetto della forma che restituisce il `crossbind.extension.js` di un pacchetto ([Descrittore e ruoli](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Le librerie e le estensioni che il progetto esclude, per nome: una libreria che il suo grafo collegherebbe, un’estensione che il grafo porta con sé, o una di quelle di crossbind che ha un’app, come `menu`, con ciò che la pagina ne chiama, i suoi comandi, store e installer. Un’opzione dell’app letta da una di esse ferma la build. Viene letto solo nel progetto in fase di build.',
    none: 'nessun valore',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Le librerie che il progetto compila dai sorgenti diversamente da come dicono le loro ricette, per nome, con le chiavi della ricetta, come `zlib: { rebuild: true }` o `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: vedi [Ricompilare dai sorgenti](/guide/prebuilt-libraries/#rebuild) e [Personalizzare una build](/guide/customizing-a-build/). Va qui anche una feature di una libreria che il suo autore ha escluso, come `gdal: { features: { gpsbabel: { getBuildParams } } }`, che il progetto attiva nella chiamata di gdal. Viene letto solo nel progetto in fase di build: nella build di una libreria stessa, una voce che modifica una dipendenza viene segnalata, e ferma la build che npm esegue prima della pubblicazione.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` installa un’estensione e la elenca in `extensions`; per una libreria installa anche i pacchetti di piattaforma dei target del progetto. Le estensioni che un’estensione porta con sé arrivano con essa, in un unico grafo a partire da questo elenco, le cui regole sono in [Il grafo](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Le feature di una libreria sono le sue parti opzionali: un elenco le attiva, come `gdal({ features: ['jpeg2000'] })`, e `{ curl: false }` ne disattiva una. Una versione precompilata a cui manca ciò che il grafo richiede si compila dai sorgenti una volta, con ciò che ha chiesto ogni dichiarante.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Una sorgente di pacchetti accetta i suoi pacchetti come parametri della sua chiamata: `conan` una versione, un intervallo Conan come `'[>=1.3 <2]'` o `{ version, options }`, e `cargo` una versione o `{ version, features, defaultFeatures }`, portando con sé `rust`. Una libreria o un’estensione dichiara i propri pacchetti allo stesso modo, ogni sorgente unisce ciò che riceve, e dove due non concordano decide il progetto. Un import `conan:` o `cargo:` non dichiarato ferma la build. Le loro opzioni: [conan()](/reference/extension-options/conan/) e [rust() e cargo()](/reference/extension-options/rust/).",
    Paths: 'Percorsi',
    'Always `import.meta.url`.': 'Sempre `import.meta.url`.',
    'The project root.': 'La radice del progetto.',
    'the folder of `config`, else the current folder': 'la cartella di `config`, altrimenti la cartella corrente',
    'A root above the project, for a monorepo (see below).':
        'Una radice sopra il progetto, per un monorepo (vedi sotto).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Le radici dei sorgenti C++, **un array**. Il loro ordine stabilisce la precedenza degli include. `cpp()` cerca qui i file di intestazione e i moduli SWIG, a meno che i suoi `paths` non dicano altrimenti.',
    'The build cache.': 'La cache della build.',
    'The staging folder.': 'La cartella di preparazione.',
    'Where the built files go.': 'Dove vanno i file compilati.',
    'the same as `build`': 'lo stesso di `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Il percorso di `CMakeLists.txt`. Impostalo solo quando la tua struttura è diversa.',
    'They resolve in this order:': 'Si risolvono in questo ordine:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Con `paths.config`, `paths.project` è per impostazione predefinita la sua cartella.',
    'A `paths.project` given resolves to an absolute path.':
        'Un `paths.project` indicato si risolve in un percorso assoluto.',
    'With neither, the project is the current folder.': 'Senza nessuno dei due, il progetto è la cartella corrente.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Ogni altro percorso, `base`, `cache`, `build`, `output`, `native` e `cmake`, si risolve poi rispetto a `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker non vede nulla sopra la cartella del progetto. In un monorepo, fai puntare `base` alla radice del repository:',
    'C and C++ headers': 'File di intestazione C e C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'I tuoi file di intestazione sono esposti a JavaScript tramite `cpp`, da `@crossbind/extension-cpp`, che `crossbind add @crossbind/extension-cpp` installa ed elenca. Una libreria che distribuisce file di intestazione lo porta con sé, quindi un progetto che importa solo i file di intestazione delle sue librerie non elenca altro. Le sue impostazioni sono le opzioni della sua chiamata:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) elenca ogni opzione, con il suo valore predefinito.',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` restringe ciò che viene compilato. La maggior parte dei progetti imposta solo `runtime`: `'st'` (il valore predefinito) o `'mt'`. `mt` chiede di più al server; vedi [Thread e worker](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, a thread singolo, o `'mt'`, wasm multithread, che richiede `SharedArrayBuffer`, e quindi le intestazioni COOP/COEP, nella produzione di un browser ([Thread e worker](/guide/threads/)). Una libreria di `extensions` che è `'mt'` lo rende `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Il binario che crea una build: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` o `'app'`. Di solito non è impostato: i plugin dei bundler scelgono il proprio, e sulla riga di comando `-e` ne sceglie uno o più e ha la precedenza su questo. Senza nessuno dei due, `crossbind build` crea solo gli archivi statici in `<paths.output>/prebuilt/<target>/`. `'node'` è un modulo wasm con `-p wasm` e un addon Node-API con `-p darwin`, `linux`, `linuxmusl` o `win32`, e `'native'` un eseguibile su quei quattro. Con `-p wasi`, `'wasi'` è un comando e `'http'` un componente di servizio wasi:http ([Eseguibili e WASI](/guide/executables/)). `'app'` è l’host di un’app con `-p darwin` o `linux`, un progetto Xcode con `-p ios` e un progetto Gradle con `-p android`; impostato qui, fa anche della build del plugin di Vite quella dell’app ([App](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Impostazioni solo per alcuni target. Una voce si applica quando ogni campo che imposta (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) corrisponde al target.',
    'An entry applies where each of these it sets matches:':
        'Una voce si applica dove corrisponde ciascuno di questi campi che imposta:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` o `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` o `'x64'`",
    "`'st'` or `'mt'`": "`'st'` o `'mt'`",
    "`'release'` or `'debug'`": "`'release'` o `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` o `'edge'`",
    'And its `specs`:': 'E i suoi `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flag del compilatore per i sorgenti che crossbind compila da sé ([Punti di sostituzione](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flag `-s` e `-O` per emcc, solo su wasm. Seguono il `-O3` predefinito, quindi `-Oz` o `-Os` ha la precedenza.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flag aggiunti al collegamento di un comando wasi, solo sulla piattaforma `'wasi'` ([Eseguibili e WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Le librerie di sistema di cui ha bisogno il collegamento nativo di un addon, di un eseguibile o di un’app, su ogni piattaforma tranne `'wasm'` e `'wasi'`. I flag delle dipendenze si sommano.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Variabili d’ambiente del modulo in esecuzione. Un valore può essere una funzione di `(state, target)`, e il valore dell’app ha la precedenza su quello di una dipendenza.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "File di dati inclusi nel precaricamento `.data`, come `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Nomi `.a` esclusi dalla riga di collegamento.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Sulla piattaforma `'wasi'`, `env` e `data` sono anche il contratto di runtime del runner di un comando `-bin`: le cartelle di dati diventano preopen `--dir`, ed `env` l’ambiente del guest, dove `_CROSSBIND_DATA_PATH_` sta per il `/data` montato.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Il suo uso più comune, distribuire file di dati, ha una pagina dedicata: [File di dati](/guide/data-files/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` in `extensions` descrive un’app (`target: { runtimeEnv: 'app' }`) con le sue opzioni: il suo nome, ID, icona e finestra, i link che la aprono e i motivi che fornisce per i dispositivi. [Impostazioni dell’app](/reference/app/window/) elenca ogni opzione. `extensions` elenca anche le altre estensioni dell’app, ciascuna chiamata con le sue opzioni, come `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Un’opzione passata ad `app()` che né crossbind né un’estensione elencata nella configurazione legge ferma la build.',
    Export: 'Esportazione',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` conta solo quando pubblichi un pacchetto: descrive ciò che riceve chi lo usa.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` per C e C++. Un crate Rust elenca invece `rust({ crate: '.' })` nelle sue `extensions` ([Pubblicazione dei pacchetti](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.': 'I nomi base dei file `.a` che crea la build, uno per voce.',
    'The include and library folder names inside `dist`.': 'I nomi delle cartelle include e library dentro `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Per impostazione predefinita solo l’archivio bridge generato viene collegato per intero, e ogni altro archivio viene ridotto a ciò che il bridge raggiunge. `true` collega per intero ogni archivio: in un’app, la disposizione precedente; nella configurazione di un pacchetto stesso, per i membri che si registrano da inizializzatori statici e non devono mai essere scartati.',
    'A library of its own C++:': 'Una libreria con il proprio C++:',
    'TypeScript output': 'Output TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` tipizza i binding così come sono. `'promise'` racchiude ogni tipo restituito generato in `Promise<...>`, per un’app che gira con `initNative({ useWorker: true })`, o un altro bridge asincrono, dove ogni chiamata si risolve più tardi. I costruttori restano tipizzati come sincroni in entrambi i casi: scrivi `await new X(...)`, che non fa nulla in un runtime sincrono ed è necessario sotto un worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Per chi crea pacchetti: scrive un unico `.d.ts` sui file di intestazione pubblici e configura `package.json`, così gli import di `<pkg>/<any>.h` ricevono i tipi.',
    'The rest': 'Il resto',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Le estensioni dei sorgenti C e C++; quelle dei file di intestazione e dei moduli SWIG le decide cpp ([sopra](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Non impostarlo qui: gli hook di build stanno in [crossbind.build.js](/reference/config/crossbind-build/), che viene unito alla configurazione.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Sostituisce il controllo che stabilisce se un target è abilitato, che per impostazione predefinita verifica se il suo output esiste.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Il tag git a cui si trova il sorgente di un pacchetto pubblicato, a cui rimandano i passaggi di ricollegamento di una libreria LGPL, come `{repository}/tree/{tag}`. `{name}` e `{version}` sono quelli del pacchetto stesso; un progetto che crea un tag per ogni release scrive `'v{version}'`. Il tag deve esistere dove il repository è pubblico.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Il comando WASI del progetto stesso come comando npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` rende il `main()` di `src/native`, che `crossbind build -p wasi -e wasi` compila, il comando npm `wordfreq-wasi`. Richiede `paths: { output: \'dist\' }` e, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Eseguibili e WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Le impostazioni della macchina (runner, team Xcode, wasi-sdk locale) stanno in `~/.crossbind/config.json`, mai nella configurazione del progetto. Quando più di un livello può cambiare un’impostazione, usa quello più alto: vedi [Punti di sostituzione](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Non in questo file: le opzioni di runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` in `crossbind.config.js` non ha alcun effetto. Le opzioni di runtime vanno a `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Ogni opzione è in [API runtime](/reference/js/init-native/#options). Quelle che cambiano di più il comportamento: [Thread e worker](/guide/threads/) e [File](/guide/files/).',
};
