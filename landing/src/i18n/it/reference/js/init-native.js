// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Italian, keyed by its English.
export default {
    'initNative()': 'initNative()',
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
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Senza un bundler, importa il loader compilato dalla cartella di output (`outDir`, qui `dist`) e chiama il suo export predefinito. Le build per Node.js e per l’edge scrivono anche un modulo ES per runtime che esporta `initNative` e ogni nome esposto: `node/wasm.mjs`, `node/napi.mjs` ed `edge/wasm.mjs`. In una semplice pagina, un tag `<script>` con il loader per il browser definisce una funzione globale `initNative`.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Un pacchetto li pubblica sotto percorsi propri, e un pacchetto standalone come sua radice:',
    Options: 'Opzioni',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'I runtime wasm (browser, Node.js ed edge) accettano le stesse opzioni con valori predefiniti diversi. Un runtime ignora un’opzione che non gli serve.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Browser: esegue il modulo in un Web Worker, quindi ogni chiamata restituisce una Promise ([modalità worker](#worker)). OPFS lo richiede.',
    '`true` where `Worker` exists, as in every browser': '`true` dove esiste `Worker`, come in ogni browser',
    'Browser, worker mode: the script the worker starts from.':
        'Browser, modalità worker: lo script da cui parte il worker.',
    'the loader script': 'lo script del loader',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Browser: monta l’Origin Private File System in `/opfs`, solo dentro il worker. Vedi [File](/guide/files/). Funziona in Chrome 86, Firefox 111 e Safari 15.2 e versioni successive. Una build `st` richiede per questo [`-sJSPI`](/reference/bindings/cpp/#jspi).',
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
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Nomi dei file sotto `path`. Un plugin per bundler li imposta da sé e ignora i tuoi. Un indirizzo completo, `https:` o `blob:`, o un percorso dalla radice viene usato così com’è, così un file può arrivare da un altro host o da `URL.createObjectURL()`.',
    "the build's file names": 'i nomi dei file della build',
    'Function options do not cross into a worker': 'Le opzioni funzione non passano nel worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Con `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` e `getWasmFunction` vengono ignorate: una funzione non può essere inviata a un worker, quindi il worker scrive i log con i prefissi predefiniti. Passa `useWorker: false` quando ti servono.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Un addon Node-API (`-o node-addon` su una piattaforma desktop) accetta tre opzioni:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variabili d’ambiente. Un valore passato qui sostituisce quello del processo; un valore della build non lo fa mai.',
    'Where the addon is.': 'Dove si trova l’addon.',
    'next to the loader, or in its platform package': 'accanto al loader, o nel suo pacchetto di piattaforma',
    'The data folder. It cannot change once the addon has started.':
        'La cartella dei dati. Non può cambiare una volta avviato l’addon.',
    '`data/` next to the loader': '`data/` accanto al loader',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'Non ha il runtime di Emscripten: niente worker, file system virtuale né reindirizzamento dei log. Il suo modulo contiene le classi e le funzioni esposte, con `toArray` e `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'In React Native, `initNative()` non accetta opzioni; si applica l’opzione `env` della build.',
    'The module': 'Il modulo',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'La Promise si risolve con il modulo: le classi, le funzioni, gli enum e le costanti esposti, gli stessi valori che ricevono gli import con nome, con le funzioni di supporto di [Modulo](/reference/js/module/).',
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
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Imposta `dts: 'promise'` in `crossbind.config.js` perché anche i tipi generati restituiscano Promise. Con [`-sJSPI`](/reference/bindings/cpp/#jspi), ogni chiamata restituisce una Promise anche senza worker, e i tipi lo indicano da soli.",
    'Stopping the module': 'Fermare il modulo',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Nelle build wasm per browser e Node.js, `initNative.terminate()` scarta il modulo (e ferma il worker in modalità worker), così il successivo `initNative()` ne avvia uno nuovo. Un addon Node-API non può essere scaricato: la chiamata successiva si risolve con lo stesso modulo, con il suo stato nativo intatto.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'In modalità worker ferma il worker. Ogni chiamata a cui il worker non ha risposto viene rifiutata con un `AbortError`, e così un `initNative()` ancora in avvio; una chiamata fatta in seguito sul vecchio modulo, o su un oggetto che ha fornito, viene rifiutata allo stesso modo. È così che una pagina ferma una chiamata ancora in corso. Del vecchio worker non resta nulla: apri di nuovo i dati.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'È il browser a decidere quando si ferma il codice del worker. Chromium lascia proseguire per circa altri due secondi la chiamata in cui si trova il worker, quindi un lavoro più breve termina comunque e scrive il suo output, anche se la sua chiamata è stata rifiutata. Ciò che ha scritto la chiamata fermata resta nel file system, compreso un output scritto a metà: rimuovilo prima che il lavoro venga eseguito di nuovo.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Senza un worker non c’è nulla da fermare: una chiamata occupa il thread su cui è stata fatta finché non restituisce, allo stesso modo sul thread della pagina e in un addon Node-API.',
    'Logging and environment': 'Log e ambiente',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Per impostazione predefinita, le righe di stdout vanno a `console.debug` e quelle di stderr a `console.error`, con i prefissi `wasm stdout:` e `wasm stderr:`. Per inviarle al tuo logger, tieni il modulo sul thread della pagina:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'I valori `env` del runtime sono stringhe, unite sopra l’opzione `env` che la build dichiara in `data` ([File di dati](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in un valore diventa la cartella dei dati: `/crossbind` nel browser e sull’edge, `data/` accanto al loader in Node.js.',
    'Object lifetime': 'Ciclo di vita degli oggetti',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Quando vengono liberati gli oggetti forniti da un modulo, e quando chiamare `.delete()`: vedi [Ciclo di vita degli oggetti](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind scrive un `.d.ts` per ogni import nativo: vedi [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Insidie comuni',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` in `crossbind.config.js` non ha alcun effetto: le opzioni di runtime vanno a `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` in un browser di solito indica un `new X()` la cui Promise non è mai stata attesa con await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (o `crossbind: GDALVersionInfo is not bound in the native module` in un worker): anche una funzione del file di intestazione di una dipendenza che raggiungi solo tramite il modulo richiede un import con nome; vedi [Cosa espone il file di intestazione di una libreria](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montare `/opfs/...` dal thread della pagina lancia un errore, e lo stesso fa qualsiasi percorso `/opfs` mentre `fs.opfs` è disattivato.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` funziona nel server di sviluppo ma fallisce in produzione quando il server non invia le intestazioni COOP/COEP; vedi [Thread e worker](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Gli ambienti edge non hanno Web Worker: niente `useWorker`, niente OPFS e niente `mt`.',
};
