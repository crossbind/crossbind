// The guide's "Threads and workers" page (src/guide/pages/threading.js) in Italian, keyed by its English.
export default {
    'Threads and workers': 'Thread e worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st contro mt, useWorker e le intestazioni COOP/COEP necessarie in produzione.',
    "Two independent switches: `runtime: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Due interruttori indipendenti: `runtime: 'st' | 'mt'` è una scelta in fase di build dei thread dentro il modulo wasm, e `useWorker` una scelta in fase di esecuzione del thread JavaScript su cui gira il modulo. Usane uno, entrambi o nessuno.",
    'The two axes': 'I due assi',
    "runtime: 'st'": "runtime: 'st'",
    "runtime: 'mt'": "runtime: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, il valore predefinito nel browser',
    'wasm in one Web Worker, main thread stays free': 'wasm in un Web Worker, il thread principale resta libero',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm in un worker, con i pthread avviati da lì: richiede COOP/COEP; OPFS attivo per impostazione predefinita',
    'wasm on the main thread, synchronous calls': 'wasm sul thread principale, chiamate sincrone',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthread tramite `SharedArrayBuffer` sul thread principale: richiede COOP/COEP',
    'You want': 'Vuoi',
    Pick: 'Scegli',
    'The quickest path to C++ in the browser': 'La via più rapida per il C++ nel browser',
    '`st`, the defaults': '`st`, le impostazioni predefinite',
    'Synchronous calls from the page': 'Chiamate sincrone dalla pagina',
    'Persistent storage in the browser (OPFS)': 'Archiviazione persistente nel browser (OPFS)',
    '`mt`, with the default worker': '`mt`, con il worker predefinito',
    'CPU-bound parallelism (image, geo, crypto)': 'Parallelismo per carichi CPU (immagini, geo, crittografia)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'solo `st`, senza worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'sempre `mt`; nessuna configurazione del server',
    'Turning on multithreading': 'Attivare il multithreading',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Se una dipendenza è `mt`, anche il tuo progetto diventa `mt`: una libreria multithread non può essere usata in single-thread.',
    'The COOP/COEP requirement': 'Il requisito COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Il wasm multithread richiede `SharedArrayBuffer`, che i browser concedono solo con l’isolamento tra origini (cross-origin isolation). Il tuo server deve inviare due intestazioni di risposta:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Senza di esse `SharedArrayBuffer` non è definito e l’inizializzazione fallisce senza avvisi. Verificalo dalla console della pagina pubblicata:',
    Host: 'Server',
    'Where the headers go': 'Dove vanno le intestazioni',
    'Vite dev server and preview': 'Server di sviluppo e anteprima di Vite',
    'sent by `crossbind()`': 'inviate da `crossbind()`',
    'Webpack and Rspack dev servers': 'Server di sviluppo di Webpack e Rspack',
    'Rsbuild dev server and preview': 'Server di sviluppo e anteprima di Rsbuild',
    '`next dev` and `next start`': '`next dev` e `next start`',
    'sent by `crossbind(nextConfig)`': 'inviate da `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'l’array `headers` in `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'un file `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` e l’equivalente per COEP',
    'Express or your own server': 'Express o un tuo server',
    'middleware that sets both on every response': 'un middleware che le imposta entrambe su ogni risposta',
    'require-corp blocks third-party assets': 'require-corp blocca le risorse di terze parti',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Either switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy those assets through your own origin.':
        'Immagini, font e script di altre origini smettono di caricarsi a meno che non inviino `Cross-Origin-Resource-Policy: cross-origin`. Passa a `Cross-Origin-Embedder-Policy: credentialless`, oppure fai passare quelle risorse da un proxy sulla tua origine.',
    'What changes with useWorker': 'Cosa cambia con useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/guide/runtime-api/#worker) lists everything that changes.':
        'Il modulo gira nel suo Web Worker e la pagina comunica con esso tramite proxy: la stessa API, ma ogni chiamata restituisce una Promise. È attivo per impostazione predefinita in ogni browser; passa `useWorker: false` per tenere il modulo sul thread della pagina. [Modalità worker](/guide/runtime-api/#worker) elenca tutto ciò che cambia.',
    'Where it does not apply': 'Dove non si applica',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Gli ambienti edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) non hanno il costruttore Worker né `SharedArrayBuffer`: solo `st`, con `m.FS` in memoria.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply.":
        '**Le build React Native** sono sempre `mt`, con i thread del dispositivo stesso: non servono intestazioni, e `useWorker` non si applica.',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js** esegue `mt` senza alcuna configurazione.',
    Pitfalls: 'Insidie',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Funziona in sviluppo, fallisce in produzione.** Una build `mt` richiede le intestazioni che il server di sviluppo invia e il tuo server forse no. Controlla `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Build miste.** Mescolare build `mt` e `st` in un bundle fallisce con un errore di compilazione in streaming. Dopo il cambio, ricompila da zero.',
};
