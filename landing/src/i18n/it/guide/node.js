// The guide's "Node.js" page (src/guide/pages/node.js) in Italian, keyed by its English.
export default {
    "Bun and Deno":
        "Bun e Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Dopo aver compilato l’addon, precarica gli hook generati per importare gli header e i moduli Rust. Questo esempio usa un Mac con chip Apple. Concedi a Deno l’accesso FFI solo al file `.node` per il tuo computer.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Se hai già un addon, usa `prebuilt` per [Lambda](/reference/config/crossbind-config/#lambda) o [Vercel](/reference/config/crossbind-config/#vercel). Le importazioni da `@crossbind/extension-node-addon/functions` continuano a funzionare.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Esegui `crossbind doctor` per controllare il gestore e le sue importazioni. Lambda richiede anche `zip` nel `PATH`.",
    'Lambda and Vercel functions':
        'Funzioni Lambda e Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Compila una funzione Node.js 24 per Linux con glibc. Per ogni architettura, `crossbind build -b release` genera un file ZIP per Lambda e una cartella per Vercel. Scegli i file per la CPU su cui verrà eseguita la funzione.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Per Lambda, esporta `handler` da `index.mjs`. Per Vercel, imposta un gestore HTTP come esportazione predefinita di `serve.mjs`. Importa i file di intestazione locali e i file Rust come di consueto. Verifica [quali dipendenze può raggruppare la build](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Se un pacchetto carica file in fase di esecuzione, dichiaralo come dipendenza ed elenca i percorsi dei file necessari rispetto alla sua cartella di installazione. La build include il file `package.json` del pacchetto e sostituisce `{arch}` con `arm64` o `x64`. Per ogni CPU, fornisci un binario Node-API per Linux con glibc. Nel gestore, `import(name)` accetta solo i nomi dei pacchetti elencati.',
    'The build creates the files locally. It does not deploy them.':
        'La build crea i file in locale. Non li distribuisce.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Esegui C++ in Node.js come WebAssembly o come addon Node-API nativo, e importa direttamente i file di intestazione.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js esegue il tuo C++ in due modi: come WebAssembly, un solo file `.wasm` per ogni sistema operativo, o come addon Node-API, codice nativo compilato per ogni piattaforma. Entrambi rispettano il contratto di `initNative()`, quindi lo stesso codice dell’app gira con l’uno o con l’altro.',
    'Which one': 'Quale scegliere',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'un solo `.wasm` e un loader, per ogni sistema operativo e CPU',
    'a `.node` file per platform, and a loader that picks one':
        'un file `.node` per piattaforma e un loader che sceglie quello giusto',
    'Built on': 'Compilato su',
    'any machine with Docker': 'qualsiasi macchina con Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addon Linux e Windows in Docker su qualsiasi macchina, addon macOS su un Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` legge e scrive sul disco della macchina',
    'C++ uses the OS directly; there is no `m.FS`': 'il C++ usa direttamente il sistema operativo; non c’è `m.FS`',
    Threads: 'Thread',
    '`-t mt` runs pthreads, with no setup': '`-t mt` esegue i pthread, senza configurazione',
    'one Node environment per process, so no `worker_threads`':
        'un solo ambiente Node per processo, quindi niente `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Scegli l’addon per il processo principale di [Electron](/guide/electron/), per la memoria nativa o l’accesso al sistema, oppure per usare una libreria precompilata senza nulla da compilare. Non è automaticamente più veloce: alcune chiamate sono più rapide come addon e altre su wasm ([le misure](/guide/performance/#speed)), quindi misura il tuo carico di lavoro prima di cambiare.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Installa `crossbind`, fai puntare `outDir` a `dist` e compila con `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Il loader, `dist/my-app-wasm-wasm32-st-release.node.js`, è CommonJS, quindi lo caricano sia `require` sia `import`. Le chiamate sono sincrone: Node.js esegue il modulo senza worker. In un modulo collegato con [`-sJSPI`](/reference/bindings/cpp/#jspi) restituiscono Promise.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "La stessa build scrive `dist/node/wasm.mjs`, che esporta direttamente ogni nome esposto: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importare direttamente i file di intestazione',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Anche un’app Node.js può importare il suo codice nativo come fa un’app con bundler: un suo file di intestazione, il file di intestazione di una libreria, un file di intestazione `conan:`, un file `.rs` o un crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Durante lo sviluppo, avvia Node tramite `crossbind/node/dev`: compila prima dell’avvio dell’app quando sono cambiati i sorgenti nativi, la configurazione o gli import. La seconda riga riavvia anche l’app quando cambia un file in `src/native`:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` trova questi import nei tuoi sorgenti, li espone e scrive gli hook che li servono, `dist/node/wasm.register.mjs`. Un’app distribuita si avvia con questi e non richiede crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Un import che la build non ha visto, come uno specificatore calcolato in fase di esecuzione, fallisce finché non compili di nuovo. Anche `require()` di un file di intestazione funziona; leggi i suoi nomi quando la Promise di `initNative()` si risolve.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'La build legge `import`, `export … from`, `import()` e `require()` con una stringa letterale, nei tuoi file `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` e `.cts`, fuori da `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` e dalle cartelle che iniziano con un punto. Da lì:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Un nome importato per la prima volta dall’ultima build, una costante o una funzione di una dipendenza, ferma Node all’import con `does not provide an export named` finché non ricompili.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Un import `cargo:` o `conan:` che la configurazione non dichiara fa fallire la build.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Un import relativo ha bisogno del suo file su disco quando l’app è in esecuzione, poiché Node verifica che esista; un import di pacchetto, `conan:` o `cargo:` no.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` prende l’intero modulo, quindi il file di intestazione espone ogni costante e funzione che ha.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Una build i cui sorgenti non importano nulla di nativo non scrive alcun hook, e rimuove quelli scritti da una build precedente.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` scrive l’output della build su stderr, e una build che fallisce ferma l’app con il suo errore; un avvio senza modifiche costa qualche decina di millisecondi. Un processo in esecuzione non può sostituire il binario che ha caricato: un import nativo aggiunto mentre l’app è in esecuzione richiede un riavvio, che `--watch` esegue, e una dipendenza ricompilata sul posto richiede un `crossbind build`. Un comando che avvia Node da sé riceve gli hook come `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'File e thread',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` è il file system della macchina: il C++ apre percorsi reali, relativi a `process.cwd()`, e `/memfs/` sta in memoria. I file di dati che una libreria legge finiscono in `dist/data`; distribuiscili con il loader. Compila con `-t mt` per un modulo multithread, che Node esegue senza configurazione, anche se il suo primo `initNative()` richiede più tempo mentre si avviano i thread worker; `dist/node/wasm.mjs` copre solo la build single-thread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Un addon è codice nativo dentro il processo Node: un file `.node` per piattaforma e architettura, e un loader CommonJS che sceglie quello giusto (su Linux, anche in base alla libreria C).',
    Prebuilt: 'Addon precompilati',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Ogni libreria pubblica il suo addon precompilato come `@crossbind/extension-<name>-standalone-napi`: niente build, niente Docker, niente crossbind. npm installa solo l’addon per la macchina. Questi pacchetti richiedono Node.js 22.12 o versioni successive.',
    'Your own addon': 'Un tuo addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compilane uno quando l’app ha un suo C++. Installa l’host Node-API accanto a `crossbind`, mantieni `outDir: 'dist'` nella configurazione e compila per la piattaforma di questa macchina con `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Questo scrive un addon per architettura (come `dist/my-app.darwin-arm64.node`), il loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` con ogni nome esposto, e i file di dati delle librerie in `dist/data`; una build di debug (`-b debug`) scrive `my-app.native.debug.cjs` e addon `.debug.node`. Una libreria ha bisogno dei suoi pacchetti desktop, come `@crossbind/extension-zlib-linux`, che `crossbind add -p` installa; vedi [Librerie precompilate](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Gli hook di import funzionano allo stesso modo: con `@crossbind/core-embind-napi` installato, `crossbind/node/dev` compila l’addon invece del wasm, e un’app distribuita si avvia con `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Gira su',
    "a Mac with Xcode's command line tools": 'un Mac con gli strumenti da riga di comando di Xcode',
    'macOS 11 or later': 'macOS 11 o versioni successive',
    'any host, in Docker': 'qualsiasi macchina, in Docker',
    'glibc 2.28 or later': 'glibc 2.28 o versioni successive',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 o versioni successive (Alpine 3.21 e successive)',
    'Windows 10 or later': 'Windows 10 o versioni successive',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` sceglie la piattaforma di questa macchina (su Linux, `linux` o `linuxmusl` in base alla sua libreria C); `-p macos,linux,linuxmusl,windows` le compila tutte e quattro, ciascuna per arm64 e x64. Un Mac compila i propri addon senza Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Un addon Linux o Windows porta con sé il proprio runtime C++; un addon macOS usa quello del sistema. Un addon Windows porta con sé anche parti del runtime mingw-w64 e winpthreads, le cui licenze richiedono i loro avvisi quando lo distribuisci: `crossbind licenses --platform windows --notices` li elenca.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust, un file `.rs` o un crate `cargo:`, si compila in Docker per Linux e Windows. Un addon macOS lo compila con il Rust di questa macchina e il target cargo di ogni architettura, come `rustup target add x86_64-apple-darwin` su un Mac arm64.',
    'Publish addons as packages': 'Pubblicare gli addon come pacchetti',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Per pubblicare una libreria in modo che npm installi solo l’addon che serve a una macchina, suddividila come lo sono i pacchetti `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Un pacchetto per ogni piattaforma per cui pubblichi, chiamato `<package>-<platform>-<arch>`, come `my-lib-linux-x64`. Imposta `os`, `cpu` e, su Linux, `libc`, fa puntare `main` al suo addon in `dist` e lo compila da sé: `crossbind build -p linux -a x64 -o node-addon -b release`. Il suo `crossbind.config.js` espone ciò che espone il pacchetto che gli utenti installano.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Il pacchetto che gli utenti installano elenca quei pacchetti in `optionalDependencies`. La sua build, `crossbind build -p <platforms> -o node-addon -b release`, non collega alcun addon: scrive il loader, `dist/node/napi.mjs` con i suoi tipi, e i dati.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Elenca tante piattaforme quante sono quelle per cui pubblichi. Su una macchina che nessuna di esse copre, `initNative()` viene rifiutata, indicando le piattaforme per cui il pacchetto ha addon. `crossbind licenses -o node --package`, con `--platform <platform>` per una sola piattaforma, scrive il `LICENSE`, `sbom.cdx.json` e il campo `license` di ogni pacchetto.',
    Limits: 'Limiti',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Un solo ambiente Node per processo.** L’addon non può essere caricato di nuovo in un worker `worker_threads`; lì la Promise di `initNative()` viene rifiutata con un errore.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Un addon Linux si carica solo sulla libreria C per cui è stato compilato.** Distribuisci sia `linux` sia `linuxmusl` quando l’app può girare su Alpine; il loader sceglie tra i due, mentre un addon glibc caricato a mano con musl manda in crash il processo.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**La build per il browser non gira in Node.** Un loader `-o browser` è compilato solo per il web; compila con `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'App complete: {wasm}, {native} e {standalone}. Ognuna è anche un template: `{create} my-app Backend Node.js WebAssembly`, con `Node-API` o `Standalone` come ultima parola.',
    Output: 'Output',
    Files: 'File',
    Platform: 'Piattaforma',
};
