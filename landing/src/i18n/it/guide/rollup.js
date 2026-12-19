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
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Compila le dipendenze, e aggiunge i sorgenti nativi, `nativeDir`, all’osservazione di Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Collega il wasm, ed emette `crossbind.js`, `crossbind.wasm` e `crossbind.data.txt` come asset del bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup da solo non ha un percorso di base, quindi il bundle li carica dalla radice del sito. Non ha nemmeno un server di sviluppo: `rollup -c -w` ricompila il wasm quando cambia un file nativo, e nessuna pagina viene ricaricata.',
    "As an app's page": 'Come pagina di un’app',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Per un’[app](/guide/apps/), `crossbind build` esegue `rollup -c` o `rolldown -c`. Includi un file di configurazione di Rolldown per scegliere Rolldown. Se esistono entrambe le configurazioni, imposta `page: 'rolldown'` o `page: 'rollup'`. Vedi [Strumento della pagina](/reference/cli/app/#tool) per i comandi che esegue ogni strumento.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` serve la pagina ed esegue di nuovo il comando di build quando un file cambia. Se la build fallisce, l’app continua a mostrare l’ultima pagina funzionante.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "L’app riceve l’intera cartella `output.dir` o la cartella che contiene `output.file`. Anche i file rimasti da build precedenti finiscono nell’app. Usa una cartella pulita per la pagina e tieni l’app fuori da essa con `outDir: 'release'`.",
    Threads: 'Thread',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Una libreria compilata con `threading: 'mt'` ha bisogno delle intestazioni di isolamento ovunque venga eseguita, e Rollup scrive solo il bundle: le invia l’app che la usa ([Thread e worker](/guide/threads/#coop-coep)).",
    'Check it': 'Verificare',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` viene eseguito senza errori, e `dist/` contiene il tuo bundle, `crossbind.js` e `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Con `-w`, modificare un file `.cpp` avvia una nuova build.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Un progetto che usa la libreria la chiama: `await initNative()`, poi la funzione.',
    Pitfalls: 'Insidie',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Sorgenti nativi altrove.** L’osservazione usa `nativeDir`, `src/native` se non impostato: i sorgenti spostati altrove richiedono di impostarlo, altrimenti le loro modifiche non compilano nulla.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Una libreria IIFE o UMD per Node.** Il loader si aspetta moduli standard: usa `esm` o `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Il codice di raccordo incluso nel bundle della libreria.** Il plugin esclude `/crossbind.js`, così il progetto che usa la libreria carica quello compilato: non includerlo nel bundle.',
};
