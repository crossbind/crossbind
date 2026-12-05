// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Italian, keyed by its English.
export default {
    'Runtime API': 'API runtime',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) per intero: da dove viene, ogni opzione che accetta e il modulo che restituisce.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` avvia il runtime nativo e si risolve con il modulo. Ogni modulo generato la esporta, e una sola chiamata serve tutti gli import nativi dell’app. Le sue opzioni sono scelte di runtime: `crossbind.config.js` non le raggiunge, a parte l’opzione `env` della build.',
    'The 30-second model': 'Il modello in 30 secondi',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'In fase di build, `crossbind build` (o il plugin del tuo bundler) compila il codice nativo come dice `crossbind.config.js`. In fase di esecuzione, la tua app chiama `initNative()` una volta; quando si risolve, ogni binding è pronto.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Gli import con nome valgono `null` finché la Promise non si risolve. Un modulo importato dopo l’avvio del runtime viene esposto appena si carica.',
    'Where it comes from': 'Da dove viene',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Con un plugin per bundler, importala da qualsiasi file di intestazione (header), file `.rs`, crate `cargo:` o file di intestazione `conan:` che importi già: esportano tutti la stessa funzione. La prima chiamata avvia il runtime ed espone ogni modulo importato. Le chiamate successive si risolvono con lo stesso modulo e ignorano le loro opzioni.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Senza un bundler, importa il loader compilato dalla cartella di output (`paths.output`, qui `dist`) e chiama il suo export predefinito. Le build per Node.js e per l’edge scrivono anche un modulo ES per runtime che esporta `initNative` e ogni nome esposto: `node/wasm.mjs`, `node/napi.mjs` ed `edge/wasm.mjs`. In una semplice pagina, un tag `<script>` con il loader per il browser definisce una funzione globale `initNative`.',
    Options: 'Opzioni',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'I runtime wasm (browser, Node.js ed edge) accettano le stesse opzioni con valori predefiniti diversi. Un runtime ignora un’opzione che non gli serve.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Browser: esegue il modulo in un Web Worker, quindi ogni chiamata restituisce una Promise ([modalità worker](#worker)). OPFS lo richiede.',
    '`true` where `Worker` exists, as in every browser': '`true` dove esiste `Worker`, come in ogni browser',
    'Browser, worker mode: the script the worker starts from.':
        'Browser, modalità worker: lo script da cui parte il worker.',
    'the loader script': 'lo script del loader',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Browser: monta l’Origin Private File System in `/opfs`, solo dentro il worker. Vedi [File](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` in una build `mt` per il browser, `false` in una `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Variabili d’ambiente del processo nativo, unite sopra quelle della build. `_CROSSBIND_DATA_PATH_` in un valore diventa la cartella dei dati.',
    "the build's `env`": 'l’opzione `env` della build',
    'Receives each line the C++ writes to stdout.': 'Riceve ogni riga che il C++ scrive su stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` con il prefisso `wasm stdout:`',
    'Receives each line written to stderr.': 'Riceve ogni riga scritta su stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` con il prefisso `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Viene eseguita quando il runtime è pronto, prima che la Promise si risolva.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Istanzia un modulo che hai già invece di scaricare il `.wasm`. Gli ambienti edge ne hanno bisogno; `dist/edge/wasm.mjs` lo passa al posto tuo.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Dove il loader trova i suoi file `.wasm`, di dati e del worker: un URL, un percorso dalla radice o un percorso relativo alla pagina.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'la base del bundler; `/` in una semplice pagina; la cartella del loader in Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Nomi dei file sotto `path`. Un plugin per bundler li imposta da sé e ignora i tuoi.',
    "the build's file names": 'i nomi dei file della build',
    'Function options do not cross into a worker': 'Le opzioni funzione non passano nel worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Con `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` e `getWasmFunction` vengono ignorate: una funzione non può essere inviata a un worker, quindi il worker scrive i log con i prefissi predefiniti. Passa `useWorker: false` quando ti servono.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Un addon Node-API (`-e node` su una piattaforma desktop) accetta tre opzioni:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variabili d’ambiente. Un valore passato qui sostituisce quello del processo; un valore della build non lo fa mai.',
    'Where the addon is.': 'Dove si trova l’addon.',
    'next to the loader, or in its platform package': 'accanto al loader, o nel suo pacchetto di piattaforma',
    'The data folder. It cannot change once the addon has started.':
        'La cartella dei dati. Non può cambiare una volta avviato l’addon.',
    '`data/` next to the loader': '`data/` accanto al loader',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'In React Native, `initNative()` non accetta opzioni; si applica l’opzione `env` della build.',
    'The module': 'Il modulo',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'La Promise si risolve con il modulo: le classi, le funzioni, gli enum e le costanti esposti (gli stessi valori che ricevono gli import con nome), più queste funzioni di supporto:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Restituisce come array uno `std::vector` esposto. In ogni runtime.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Restituisce un array come vettore esposto; accetta la classe o il suo nome. In ogni runtime.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Il file system virtuale di Emscripten, in memoria sull’edge. Solo build wasm: browser, Node.js ed edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Un file come `Uint8Array`; un elenco ricorsivo `[{ path, size }]`. Build wasm per browser e Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Montaggi OPFS e in memoria, e file scelti dall’utente; vedi [File](/guide/filesystem/). Solo browser.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Dove il C++ accetta uno `std::vector`, un semplice array viene convertito a ogni chiamata in modalità worker. Altrove viene convertito solo per funzioni e costruttori, quindi passa `toVector(...)` a un metodo.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un modulo che espone un puntatore esporta anche le funzioni di supporto per i puntatori (`cstring`, `allocBuffer`, `readBuffer` e le altre); vedi [C++](/guide/bindings/#pointers). Ogni modulo di file di intestazione esporta anche `AllSymbols`, il modulo avviato stesso; importarlo espone ogni funzione di quel file di intestazione.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Un’eccezione C++ lanciata da una chiamata raggiunge JavaScript come `Error`; vedi [Eccezioni](/guide/bindings/#exceptions).',
    'Worker mode': 'Modalità worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'In un browser il modulo gira in un Web Worker, a meno che tu non passi `useWorker: false`. Ogni chiamata, ogni `new` e ogni valore che leggi, costanti e campi compresi, restituisce allora una Promise:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Una chiamata restituisce',
    'the value': 'il valore',
    'a promise of it': 'una Promise del valore',
    '`new X(...)` returns': '`new X(...)` restituisce',
    'the instance': 'l’istanza',
    'a promise: write `await new X(...)`': 'una Promise: scrivi `await new X(...)`',
    'A returned `std::vector`': 'Uno `std::vector` restituito',
    'a vector object': 'un oggetto vettore',
    'a plain array': 'un semplice array',
    'A JavaScript function passed to C++': 'Una funzione JavaScript passata al C++',
    works: 'funziona',
    'cannot cross into the worker': 'non può passare nel worker',
    'Function options of `initNative`': 'Opzioni funzione di `initNative`',
    apply: 'si applicano',
    ignored: 'ignorate',
    'A path under `/opfs`': 'Un percorso sotto `/opfs`',
    throws: 'lancia un errore',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'funziona finché `fs.opfs` è attivo e il browser supporta OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Imposta `dts: 'promise'` in `crossbind.config.js` perché anche i tipi generati restituiscano Promise.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` ferma il worker, e le chiamate a cui non ha ancora risposto vengono rifiutate con un `AbortError`: è così che una pagina ferma una chiamata ancora in corso. Il successivo `initNative()` ne avvia uno nuovo.',
    'Logging and environment': 'Log e ambiente',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Per impostazione predefinita, le righe di stdout vanno a `console.debug` e quelle di stderr a `console.error`, con i prefissi `wasm stdout:` e `wasm stderr:`. Per inviarle al tuo logger, tieni il modulo sul thread della pagina:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'I valori `env` del runtime sono stringhe, unite sopra l’opzione `env` che la build dichiara in `targetSpecs` ([File di dati](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in un valore diventa la cartella dei dati: `/crossbind` nel browser e sull’edge, `data/` accanto al loader in Node.js.',
    'Object lifetime': 'Ciclo di vita degli oggetti',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Un oggetto C++ viene liberato quando il garbage collector recupera il suo handle, in un momento che non controlli. Vale nel browser, in Node.js e in React Native 0.88 e versioni successive. `.delete()` lo libera subito: chiamalo quando un oggetto tiene un file, un socket o molta memoria, e sugli oggetti creati in un ciclo. In React Native prima della 0.88, `.delete()` è l’unico modo.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Un oggetto o un’area di memoria che una libreria restituisce tramite un puntatore non elaborato resta della libreria: liberalo con la funzione della libreria stessa.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Nelle build wasm per browser e Node.js, `initNative.terminate()` scarta il modulo (e ferma il worker in modalità worker), così il successivo `initNative()` ne avvia uno nuovo. Un addon Node-API non può essere scaricato: la chiamata successiva si risolve con lo stesso modulo, con il suo stato nativo intatto.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind scrive le dichiarazioni per ogni import nativo in `.crossbind/types/`, `.crossbind/rust-crates/types/` e `.crossbind/conan/types/`. Installa la configurazione condivisa ed estendila una volta (TypeScript 5.5 o versioni successive):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Da un file di intestazione C++, le classi ricevono costruttori, campi e metodi tipizzati; gli altri nomi sono `any`, e `initNative` restituisce `Promise<unknown>`. In modalità worker, imposta `dts: 'promise'` così che ogni tipo restituito generato sia una `Promise`. I costruttori restano tipizzati come sincroni, perché TypeScript non ha costruttori asincroni: scrivi comunque `await new X()`.",
    'Common pitfalls': 'Insidie comuni',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` in `crossbind.config.js` non ha alcun effetto: le opzioni di runtime vanno a `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` in un browser di solito indica un `new X()` la cui Promise non è mai stata attesa con await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (o `crossbind: GDALVersionInfo is not bound in the native module` in un worker): anche una funzione del file di intestazione di una dipendenza che raggiungi solo tramite il modulo richiede un import con nome; vedi [Cosa espone il file di intestazione di una libreria](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montare `/opfs/...` dal thread della pagina lancia un errore, e lo stesso fa qualsiasi percorso `/opfs` mentre `fs.opfs` è disattivato.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` funziona nel server di sviluppo ma fallisce in produzione quando il server non invia le intestazioni COOP/COEP; vedi [Thread e worker](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Gli ambienti edge non hanno Web Worker: niente `useWorker`, niente OPFS e niente `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Riferimento completo: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) e [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
