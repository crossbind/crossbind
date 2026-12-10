// The guide's "Rollup" page (src/guide/pages/rollup.js) in Italian, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Compila una libreria o uno strumento con Rollup o Rolldown e crossbind(): i file di intestazione come moduli, l’osservazione dei sorgenti nativi e il codice di raccordo accanto al bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Per una libreria o uno strumento di cui crei il bundle direttamente con Rollup o Rolldown. Un’app richiede invece [Vite](/guide/vite/), che esegue gli hook dei plugin di Rollup, tra cui quelli di crossbind, con un server di sviluppo e le intestazioni di isolamento.',
    'Set up': 'Configurazione',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown accetta lo stesso `crossbind()` in `rolldown.config.js`. Risolve i pacchetti da sé, quindi non ha bisogno di alcun plugin node-resolve.',
    'What the plugin does': 'Cosa fa il plugin',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Esclude dal bundle `/crossbind.js`, il codice di raccordo, che il bundle carica durante l’esecuzione, e risolve gli import `cargo:` e i file di intestazione delle dipendenze nei loro file.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Trasforma ogni file di intestazione (header) e ogni file `.rs` nel JavaScript dei suoi binding.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'Compila le dipendenze, e aggiunge i sorgenti nativi, `paths.native`, all’osservazione di Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Collega il wasm, ed emette `crossbind.js`, `crossbind.wasm` e `crossbind.data.txt` come asset del bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup da solo non ha un percorso di base, quindi il bundle li carica dalla radice del sito. Non ha nemmeno un server di sviluppo: `rollup -c -w` ricompila il wasm quando cambia un file nativo, e nessuna pagina viene ricaricata.',
    "As an app's page": 'Come pagina di un’app',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` esegue `rollup -c`, oppure `rolldown -c` per un progetto con un `rolldown.config.js`, e crea un’app desktop o mobile dalla pagina ([App](/guide/apps/)). `crossbind app dev` serve da sé la pagina, che l’osservazione dello strumento ricompila, e apre l’app su di essa: [Lo strumento](/reference/cli/app/#tool) contiene le opzioni dell’osservazione e la cartella della pagina.',
    Threads: 'Thread',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Una libreria compilata con `target.runtime: 'mt'` ha bisogno delle intestazioni di isolamento ovunque venga eseguita, e Rollup scrive solo il bundle: le invia l’app che la usa ([Thread e worker](/guide/threads/#coop-coep)).",
    'Check it': 'Verificare',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` viene eseguito senza errori, e `dist/` contiene il tuo bundle, `crossbind.js` e `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Con `-w`, modificare un file `.cpp` avvia una nuova build.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Un progetto che usa la libreria la chiama: `await initNative()`, poi la funzione.',
    Pitfalls: 'Insidie',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Sorgenti nativi altrove.** L’osservazione usa `paths.native`, `src/native` se non impostato: i sorgenti spostati altrove richiedono di impostarlo, altrimenti le loro modifiche non compilano nulla.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Una libreria IIFE o UMD per Node.** Il loader si aspetta moduli standard: usa `esm` o `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Il codice di raccordo incluso nel bundle della libreria.** Il plugin esclude `/crossbind.js`, così il progetto che usa la libreria carica quello compilato: non includerlo nel bundle.',
};
