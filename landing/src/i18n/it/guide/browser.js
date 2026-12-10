// The guide's "Browser" page (src/guide/pages/browser.js) in Italian, keyed by its English.
export default {
    Browser: 'Browser',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly nel browser: configurazione, una pagina senza bundler, worker e hosting in produzione.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'Nel browser il tuo C++ gira come WebAssembly dietro un loader JavaScript. Un [plugin per bundler](/reference/extension-options/tools/) trasforma ogni file di intestazione (header) che importi in un modulo e distribuisce il wasm con il tuo bundle; senza un bundler, la CLI compila entrambi per un tag `<script>`.',
    Setup: 'Configurazione',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Un progetto per il browser richiede il plugin del suo bundler, un `crossbind.config.js` nella radice e un file di intestazione importato dal codice dell’app. Il generatore di progetti configura tutti e tre per React, Vue o Svelte con Vite, React con Rspack o una pagina senza bundler:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'In un’app esistente, aggiungi `crossbind()` al tuo bundler ([Plugin per bundler](/reference/extension-options/tools/)) e questa configurazione:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'Il C++ sta in `src/native`. Importa un file di intestazione e chiama `initNative()` una volta:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Le chiamate restituiscono Promise perché per impostazione predefinita il modulo gira in un Web Worker; vedi [Worker e archiviazione](#runtime).',
    'No bundler': 'Senza bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Una pagina statica si compila con la CLI e carica il risultato con un tag `<script>`. Fai puntare `paths.output` alla cartella che servi e compila per il browser:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Questo scrive `dist/my-app-wasm-wasm32-st-release.browser.js` e il suo `.wasm`. Carica lo script con un classico tag `<script>`: definisce una funzione globale `initNative`. `path` indica dove si trovano i file, rispetto alla pagina.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Senza un bundler, la build espone ogni file `.h` in `src/native`, e una libreria raggiunge la pagina tramite un tuo file di intestazione. Non ci sono né server di sviluppo né ricompilazione al salvataggio.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Qualsiasi server statico mostra la pagina, come fa `npx serve`. Pubblica con esso la cartella `dist`: la pagina carica i suoi file da lì. Una build multithread (`-r mt`) richiede anche le [intestazioni di isolamento](/guide/threads/#coop-coep), che `serve` prende da un file `serve.json` nella cartella in cui si avvia.',
    'Workers and storage': 'Worker e archiviazione',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "In un browser, `initNative()` avvia il modulo in un Web Worker. La pagina non si blocca mai sul C++, e ogni chiamata restituisce una Promise, costruzione compresa (`await new X()`). Imposta `dts: 'promise'` in `crossbind.config.js` perché i tipi generati dicano lo stesso.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Passa `useWorker: false` per tenere il modulo sul thread della pagina, dove le chiamate restituiscono direttamente i loro valori e una chiamata lunga blocca la pagina:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "I file in `/opfs/<app>/` sopravvivono a un ricaricamento; OPFS richiede il worker ed è attivo per impostazione predefinita solo nelle build `mt`. I file in `/memfs/<app>/` durano quanto la sessione. Altro in [File](/guide/files/). `useWorker` e `runtime: 'mt'` sono scelte indipendenti ([Thread e worker](/guide/threads/)).",
    Development: 'Sviluppo',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Il primo avvio in sviluppo compila in Docker (o su un [runner remoto](/guide/remote-builds/)) e richiede un po’ di tempo; gli avvii successivi riusano la cache in `.crossbind/`. I server di sviluppo compilano in debug, le build di produzione in release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Salvare un file di intestazione, un sorgente C++ o un file `.rs` in `src/native` ricompila e ricarica la pagina. I server di sviluppo di Vite e webpack, e `vite preview`, inviano le intestazioni COOP/COEP, quindi una build multithread gira in locale.',
    'Production build': 'Build di produzione',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Una build di produzione (`vite build`, `rspack build` o webpack) scrive `crossbind.js`, `crossbind.wasm` e, con i [file di dati](/guide/data-files/), `crossbind.data.txt` nella cartella di output. Distribuiscili con il bundle. Vengono caricati dal `base` di Vite o da `output.publicPath` di webpack, quindi un’app in un sottopercorso li trova.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Una build single-thread non richiede intestazioni particolari. Una build `runtime: 'mt'` richiede `SharedArrayBuffer`, che i browser abilitano solo su una pagina isolata tra origini (cross-origin isolated), quindi il server di produzione deve inviare:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Senza di esse il modulo non riesce ad avviarsi; `crossOriginIsolated` deve essere `true` nella console della pagina pubblicata. [Thread e worker](/guide/threads/#coop-coep) mostra come le invia ogni server. GitHub Pages non può farlo, quindi lì una build multithread non gira.',
    Limits: 'Limiti',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** non ha esempi né test nel repository, e il plugin per webpack non gira con Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP in sviluppo.** I server di sviluppo inviano `Cross-Origin-Embedder-Policy: require-corp` per ogni build, anche single-thread, quindi un’immagine o uno script di un’altra origine senza un’intestazione `Cross-Origin-Resource-Policy` non si carica in sviluppo ma sì in produzione.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Le callback sincrone verso il codice della pagina** non attraversano il worker: progettale come andate e ritorni con Promise, oppure imposta `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'App complete, ognuna anche template del generatore di progetti: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) e [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
