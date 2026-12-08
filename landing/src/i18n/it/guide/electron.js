// The guide's "Electron" page (src/guide/pages/electron.js) in Italian, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Carica un addon Node-API nel processo principale di Electron, chiamalo dalla finestra e crea il pacchetto dell’app.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Il processo principale di Electron è Node.js, quindi carica lo stesso addon Node-API che crossbind compila per [Node.js](/guide/node/#addon). La finestra non ha Node.js: uno script di preload espone le chiamate che le servono, e il processo principale risponde tramite IPC.',
    Setup: 'Configurazione',
    'Start from the template:': 'Parti dal template:',
    'Or, in an existing app, add this config and build the addon:':
        'Oppure, in un’app esistente, aggiungi questa configurazione e compila l’addon:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'Il C++ va in `src/native`. La build scrive gli addon di questa macchina, uno per architettura, come `dist/my-app.<platform>-<arch>.node`, e il loader `dist/my-app.native.cjs`, che ne sceglie uno in fase di esecuzione. `-p darwin,linux,win32` compila per tutte e tre le piattaforme desktop.',
    'The addon in the main process': 'L’addon nel processo principale',
    'Load the addon in the main process and answer the window over IPC:':
        'Carica l’addon nel processo principale e rispondi alla finestra tramite IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'La pagina chiama `await window.native.sample()` e mantiene la sandbox di Electron. Una libreria precompilata funziona allo stesso modo: installa il suo pacchetto `-standalone-napi` e importalo nel processo principale, come in [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Non si ricompila nulla per ogni versione di Electron: Node-API ha un’ABI stabile, quindi lo stesso addon si carica in Node.js e in Electron, anche su Windows, e `electron-rebuild` non serve.',
    Packaging: 'Creare il pacchetto',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Tieni l’output di crossbind fuori dall’archivio asar: il codice nativo di una libreria legge i suoi dati, come `proj.db`, con API per i file che non possono aprire un file dentro l’archivio. Con electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` sposta l’output di electron-builder fuori da `dist`, dove scrive crossbind, e `dist/prebuilt` (gli archivi statici da cui è stato collegato l’addon) resta fuori dall’app. Crea il pacchetto di ogni piattaforma con i suoi addon in `dist`; il loader sceglie quello per la macchina.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Il pacchetto `-standalone-napi` di una libreria tiene i suoi dati nel proprio `dist/data`, quindi lascia fuori dall’archivio anche `node_modules/@crossbind/**`. Electron Forge accetta `packagerConfig.asar.unpackDir: 'dist'`, e con pnpm richiede anche `node-linker=hoisted`.",
    Limits: 'Limiti',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Gli addon macOS si compilano solo su un Mac** con gli strumenti da riga di comando di Xcode. Gli addon Linux e Windows si compilano in Docker su qualsiasi macchina, Mac compreso.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Un solo ambiente Node per processo.** L’addon non può essere caricato di nuovo in un worker `worker_threads` del processo principale; lì la Promise di `initNative()` viene rifiutata con un errore.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) è un’app completa, con la creazione del pacchetto tramite electron-builder e un test che la CI esegue su macOS, Linux e Windows.',
};
