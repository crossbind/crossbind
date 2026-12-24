// The guide's "Introduction" page (src/guide/pages/introduction.js) in Italian, keyed by its English.
export default {
    Introduction: 'Introduzione',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Cosa fa crossbind, cosa ti dà un solo import e dove gira il risultato.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind compila C++ e Rust in WebAssembly, addon Node-API e librerie native iOS e Android, e li consegna a JavaScript come un normale modulo. Importi un file di intestazione (header) e i binding vengono generati da esso. Gli stessi sorgenti diventano anche app costruite attorno a una tua pagina ed eseguibili che non richiedono JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Niente codice di raccordo (glue code), nessun secondo sistema di build. Tutto ciò che il file di intestazione dichiara (funzioni, classi, ereditarietà, overload, vettori, mappe, enum) compare in JavaScript con gli stessi nomi.',
    'One import, no glue': 'Un solo import, nessun codice di raccordo',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Metti il tuo C++ in `src/native` e importa il file di intestazione da JavaScript. Chiama `initNative()` una volta; quando si risolve, tutto ciò che il file di intestazione dichiara è chiamabile. In un browser il modulo gira per impostazione predefinita in un Web Worker, quindi le chiamate restituiscono Promise.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust funziona allo stesso modo: importa un file `.rs` dell’app o un crate di crates.io con `cargo:`. Vedi [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Librerie che non devi compilare',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 librerie C e C++ sono distribuite precompilate come `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ e altre, compilate dai sorgenti upstream a versioni fissate. Installa la variante per la tua piattaforma e importa il suo file di intestazione; vengono compilati solo il tuo codice, i binding e il linking finale.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Un solo `initNative()` copre tutti i file di intestazione che importi. Altro in [Librerie precompilate](/guide/prebuilt-libraries/); tutte le librerie sono elencate in [Librerie](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Lo stesso import raggiunge due registri: un crate Rust da [crates.io](/guide/crates-io/) con `cargo:` e un pacchetto C o C++ da [ConanCenter](/guide/conan/) con `conan:`.',
    'Where the output runs': 'Dove gira il risultato',
    'What is produced': 'Cosa viene prodotto',
    '[Browser](/guide/browser/)': '[Browser](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly e un loader JavaScript, tramite il tuo bundler',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly o un addon Node-API nativo',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly per Cloudflare Workers o un componente `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'L’addon Node-API, caricato nel processo principale',
    '[Apps](/guide/apps/)': '[App](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Un’app macOS, Linux, Windows, iOS o Android attorno alla tua pagina',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Codice nativo iOS e Android tramite JSI, senza wasm',
    '[Executables](/guide/executables/)': '[Eseguibili](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Programmi nativi per macOS, Linux e Windows o un comando WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Il tuo JavaScript resta lo stesso su tutte queste piattaforme; cambia solo il target della build. Gli eseguibili e i componenti `wasi:http` girano senza un host JavaScript.',
    'What ends up in your bundle': 'Cosa finisce nel tuo bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Viene collegato solo il codice raggiunto dai file di intestazione che importi: due funzioni di una grande libreria costano quelle due funzioni, non l’intera libreria. Android fa eccezione: le sue build collegano archivi interi.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Cosa puoi regolare: [Prestazioni e dimensioni](/guide/performance/).',
    'Two ways to use it': 'Due modi di usarlo',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Scrivi tu il C++ o il Rust.** I tuoi sorgenti in `src/native`, importati tramite file di intestazione. La scelta migliore quando il lavoro spetta al lato nativo: un’intera pipeline in una sola chiamata.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Chiama una libreria precompilata da JavaScript.** Importa il file di intestazione del pacchetto e chiamalo. Il modo più rapido per iniziare.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Entrambi usano lo stesso `initNative()` e si combinano liberamente in un progetto.',
    'Build time and run time': 'Tempo di build e tempo di esecuzione',
    'Two files and one call set crossbind up, each read at its own time:':
        'Due file e una chiamata configurano crossbind, ognuno letto nel proprio momento:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, letto durante la build, da `crossbind build` e dal plugin del tuo bundler: cosa compilare, per quali piattaforme, con quali estensioni. Ogni progetto ne ha uno: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, chiamata quando la tua app è in esecuzione: il worker, i file e l’ambiente con cui si avvia il modulo. Ogni app la chiama: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, letto quando compili, solo in un pacchetto che incapsula una libreria C o C++: [Ricette delle librerie](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Un’opzione va dove viene letta: `useWorker: true` in `crossbind.config.js` non fa nulla, perché è un’opzione di `initNative()`. E `useWorker` e `threading: 'mt'` sono scelte separate: un worker senza thread, o thread senza un worker.",
    'Why crossbind': 'Perché crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Sotto l’import del file di intestazione, crossbind distribuisce librerie native per gli ambienti di esecuzione JavaScript: pacchetti con versione, binari per target, le loro dipendenze, ricette di build e adattatori di runtime.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Distribuzione consapevole del target.** Una famiglia di pacchetti include le varianti WebAssembly, iOS, Android, desktop e WASI, e ogni build prende solo quella del suo target.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Risoluzione delle dipendenze native.** I pacchetti dichiarano le loro dipendenze native, quindi vengono compilati e collegati nell’ordine giusto.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Un contratto di pacchetto riproducibile.** Le ricette delle librerie fissano le versioni upstream, gli hash dei sorgenti e le licenze.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Nessun codice di binding scritto a mano.** Funzioni, classi, enum, contenitori e tipi della libreria standard vengono esposti dal file di intestazione che hai già.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ e Rust.** Importa allo stesso modo i tuoi sorgenti, un crate `cargo:` o un pacchetto nativo.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Integrazioni e librerie ufficiali.** I plugin per bundler ricompilano solo ciò che è cambiato, e le librerie precompilate portano GDAL, SQLite, OpenSSL, GEOS, PROJ e altro.',
    'When you may not need it': 'Quando potrebbe non servirti',
    'A narrower problem may have a simpler answer:':
        'Un problema più circoscritto può avere una risposta più semplice:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Un progetto Node.js i cui pacchetti Node-API fanno già ciò che gli serve può tenerli: una libreria di crossbind non è di per sé un motivo per sostituirli.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Un’app Electron può restare su Electron e ricevere il suo C++ tramite crossbind come addon Node-API nel suo processo principale ([Electron](/guide/electron/)). Un’app crossbind esegue la sua pagina nella webview di sistema, senza Node.js al suo interno.',
    'A small C module for the browser alone may need only Emscripten.':
        'Un piccolo modulo C solo per il browser può richiedere soltanto Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Un servizio che la tua app chiama può essere più semplice che distribuire una grande libreria nativa a ogni client.',
    'Limits worth knowing': 'Limiti da conoscere',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'L’OPFS del browser richiede `useWorker: true`: i browser danno accesso sincrono ai file solo nei worker.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Le build multithread per il browser (`runtime: 'mt'`) richiedono le intestazioni COOP/COEP in produzione. Il pool di thread ha due worker per impostazione predefinita; la sua dimensione è configurabile.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Gli ambienti edge come Cloudflare Workers girano in single-thread con un file system in memoria: niente worker, niente OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Le build Android collegano archivi interi: lì il codice inutilizzato non viene scartato.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Le build iOS e macOS richiedono Xcode su un Mac, e iOS anche CocoaPods. Rust per queste piattaforme richiede un cargo locale. I comandi WASI richiedono wasmtime nel PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind non dà garanzie generali sulle prestazioni: la velocità dipende dal carico di lavoro, dall’ambiente di esecuzione e dai dati che attraversano il confine nativo, e un ciclo scritto a mano in JavaScript con JIT può eguagliare lo stesso algoritmo in Wasm. I [confronti pubblicati](/compare/) ne riportano il metodo e i risultati grezzi.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 è in beta: le pre-release non hanno garanzie di compatibilità fino alla prima versione stabile.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Ogni opzione e ogni valore predefinito si trovano in [Configurazione](/reference/config/crossbind-config/), [API runtime](/reference/js/init-native/) e [CLI](/reference/cli/).',
    'Where to next': 'Prossimi passi',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Avvio rapido](/guide/quick-start/): da una cartella vuota a un’app funzionante.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutorial](/tutorial/): brevi passaggi che girano nel tuo browser, senza installare nulla.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): le regole che seguono i tuoi file di intestazione e la tabella dei tipi.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Risoluzione dei problemi](/guide/troubleshooting/): gli errori più comuni e come risolverli.',
    Guide: 'Guida',
    Platform: 'Piattaforma',
};
