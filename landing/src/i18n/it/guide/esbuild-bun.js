// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Italian, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild e Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Aggiungi crossbind a uno script di build dell’API JS di esbuild o di Bun.build: crossbind() tra i plugin, e il codice di raccordo scritto accanto all’output.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'L’API JS di esbuild e `Bun.build` accettano `crossbind()` tra i loro plugin. Gli import di file di intestazione (header) e di `.rs` diventano moduli, un import `cargo:` o il file di intestazione di una dipendenza si risolve nel suo file, e ogni build scrive `crossbind.js` e `crossbind.wasm` accanto al suo output.',
    'Set up': 'Configurazione',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 o successivo lo accetta tramite la sua API JS (`esbuild.build`, `esbuild.context`), con `bundle: true`; la sua riga di comando da sola non accetta plugin:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 o successivo, tramite `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'La pagina carica il codice di raccordo dal `publicPath` della build, o dalla radice del sito: imposta `publicPath` quando `outdir` viene servito da una sottocartella. Il resto del progetto è uguale per ogni bundler: [Browser](/guide/browser/#setup).',
    "As an app's page": 'Come pagina di un’app',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Nessun file di configurazione indica a crossbind quale script compila la pagina, quindi è `crossbind.config.js` a indicarlo, come `app({ build: ['node', 'build.mjs'] })` o `['bun', 'build.bun.mjs']` ([App](/guide/apps/)). Lo script viene eseguito con la piattaforma dell’app in `CROSSBIND_APP_PLATFORM`, e `crossbind()` compila l’host dell’app e inserisce la pagina nell’app una volta che la build l’ha scritta, accanto all’`outdir` della build. `crossbind app dev` esegue di nuovo lo script a ogni modifica e serve la pagina da sé: [Lo strumento](/reference/cli/app/#tool).",
    Threads: 'Thread',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` di esbuild non invia intestazioni tue, quindi una pagina multithread richiede un altro server durante lo sviluppo, un qualsiasi server statico che invii le due intestazioni, come `serve` con un `serve.json`, e le intestazioni dell’host in produzione: [Thread e worker](/guide/threads/#coop-coep).',
    'Check it': 'Verificare',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'La build termina con codice 0, e `dist/` contiene il bundle, `crossbind.js` e `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Servita con l’`index.html` della pagina, la chiamata C++ restituisce un risultato.',
    Pitfalls: 'Insidie',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Nessun bundling.** Con `bundle: false`, esbuild lascia l’import del file di intestazione così com’è, e il browser non può caricare un file di intestazione.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun prima della 1.2.22.** Il plugin esegue il linking in `onEnd`, che Bun ha aggiunto nella 1.2.22: una versione di Bun più vecchia ferma la build.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Modalità watch.** `context.watch()` ricompila e ricollega dopo una modifica al C++; ricarica la pagina per il nuovo wasm.',
};
