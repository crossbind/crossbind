// The guide's "Vite" page (src/guide/pages/vite.js) in Italian, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Aggiungi crossbind a un progetto Vite: crossbind() accanto al plugin del tuo framework, un server di sviluppo che ricompila il wasm e una build che lo distribuisce.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` tra i plugin di Vite trasforma in modulo ogni file di intestazione (header) e ogni file `.rs` che importi. `vite` ricompila il wasm quando cambia un file nativo e ricarica la pagina, e `vite build` lo mette accanto al tuo bundle. React, Vue, Svelte, Solid e Preact non hanno bisogno di nient’altro oltre al proprio plugin.',
    'Set up': 'Configurazione',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Aggiungi `crossbind()` ai plugin, accanto a quello del tuo framework:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Il resto del progetto, il suo `crossbind.config.js`, il C++ in `src/native` e il file di intestazione che una pagina importa, è uguale per ogni bundler: vedi [Browser](/guide/browser/#setup).',
    'Develop and build': 'Sviluppare e compilare',
    'The plugin:': 'Il plugin:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'invia `Cross-Origin-Opener-Policy` e `Cross-Origin-Embedder-Policy` dal server di sviluppo e da `vite preview`, così una build multithread funziona senza alcuna configurazione del server da parte tua;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'osserva i sorgenti nativi, `paths.native` (`src/native` se non impostato): salvare lì un file `.cpp`, `.h` o `.rs` ricompila il wasm e ricarica la pagina;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'serve `/crossbind.js`, `/crossbind.wasm` e `/crossbind.data.txt` dalla build più recente;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'li carica dalla `base` di Vite, così una build con `--base /app/` funziona da `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        'Anche `crossbind app dev` e `crossbind app build` eseguono Vite, per creare un’app dalla pagina: vedi [App](/guide/apps/).',
    'Threads in production': 'Thread in produzione',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Il plugin invia le intestazioni di isolamento solo dal server di sviluppo e da `vite preview`. Una build multithread (`target.runtime: 'mt'`) funziona in `vite preview` e fallisce su un host che non le invia, senza nulla nell’output della build che ti avvisi: impostale sull’host, come mostra [Thread e worker](/guide/threads/#coop-coep) per ciascuno. Una build single-thread non ne ha bisogno.",
    'Check it': 'Verificare',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` si avvia, e la scheda «Network» non mostra alcun 404 per `/crossbind.js`, `/crossbind.wasm` o `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Una chiamata al C++ restituisce un risultato, dopo `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` scrive `dist/` con il bundle, `crossbind.js` e `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` serve la build, e una pagina multithread ha `crossOriginIsolated === true` nella console.',
    Pitfalls: 'Insidie',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Intestazioni di isolamento tue.** Il plugin le invia già in sviluppo e in anteprima: un altro livello confonde solo il prossimo lettore della configurazione.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**I percorsi di crossbind nella configurazione di Vite.** Il plugin li legge da `crossbind.config.js`: cambiali lì.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Un runtime diverso da quello che intendevi.** I thread non funzionano a meno che `crossbind.config.js` non imposti `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Un errore di build mentre la pagina si carica ancora.** Il server di sviluppo mostra l’errore nel suo overlay, e la pagina esegue l’ultima build riuscita: `npx vite build` eseguito una volta mostra l’errore per intero.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Nessuna ricompilazione dopo una modifica al C++.** Il server di sviluppo osserva `paths.native`: se i sorgenti sono stati spostati fuori da `src/native`, fallo puntare a loro.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Progetti completi: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) e [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
