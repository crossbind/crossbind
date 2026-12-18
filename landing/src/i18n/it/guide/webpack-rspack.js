// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Italian, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack e Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Aggiungi crossbind a un progetto Webpack o Rspack: crossbind() tra i plugin, con la regola del loader e le intestazioni e il middleware del server di sviluppo.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack e Rspack accettano lo stesso `crossbind()` tra i loro plugin: ciascuno chiama per primo il metodo `apply(compiler)` di un plugin, e l’integrazione webpack di crossbind risponde a entrambi. Trasforma in moduli i file di intestazione (header) e i file `.rs`, serve il modulo compilato dal server di sviluppo con le intestazioni di isolamento e lo scrive accanto alla build.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Se sia webpack sia Rspack hanno una configurazione, imposta `page` sullo strumento desiderato. Includi la configurazione di Rspack quando scegli `rspack`.',
    'Set up': 'Configurazione',
    'Add `crossbind()` to the plugins. In Rspack:': 'Aggiungi `crossbind()` ai plugin. In Rspack:',
    'In Webpack, the same:': 'In Webpack, lo stesso:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Il resto del progetto, il suo `crossbind.config.js`, il C++ in `src/native` e il file di intestazione che una pagina importa, è uguale per ogni bundler: vedi [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Cosa aggiunge crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Quando il compilatore lo applica, `crossbind()` aggiunge:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'la regola il cui loader trasforma in moduli i file di intestazione e i file `.rs`, e risolve gli import di crate `cargo:`, gli import di file di intestazione `conan:` e gli import semplici di pacchetti Rust;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'le intestazioni di isolamento del server di sviluppo e, prima del tuo middleware, quello che collega e serve `/crossbind.js`, `/crossbind.wasm` e `/crossbind.data.txt`, ricaricando la pagina dopo una modifica sotto `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Il runtime viene caricato da `output.publicPath` come lo risolve webpack, `auto` compreso, così un’app servita da `/app/` lo trova lì. Una build di produzione scrive `crossbind.js`, `crossbind.wasm` e, con i [file di dati](/guide/data-files/), `crossbind.data.txt` accanto all’output di webpack.',
    'Your own devServer': 'Il tuo devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Un tuo blocco `devServer` resta com’è: crossbind aggiunge le sue intestazioni alle tue e mette il suo middleware prima di quelli che fornisce il tuo `setupMiddlewares`.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Una tua intestazione chiamata `Cross-Origin-Opener-Policy` o `Cross-Origin-Embedder-Policy` prende il posto di quella di crossbind, e una build multithread ha bisogno che valgano `same-origin` e `require-corp`. In produzione le invia l’host: [Thread e worker](/guide/threads/#coop-coep).',
    'Check it': 'Verificare',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Il server di sviluppo si avvia, e la pagina si carica senza alcun 404 per `/crossbind.js` o `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Salvare un file `.cpp` o `.h` sotto `src/native` ricompila e ricarica la pagina.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'La build di produzione scrive `dist/` con `crossbind.js` e `crossbind.wasm`, e `crossbind.data.txt` quando i file di dati vengono precaricati.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Una chiamata al C++ restituisce un risultato dopo `await initNative()`, e una pagina multithread ha `crossOriginIsolated === true`.',
    Pitfalls: 'Insidie',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Una tua regola per i file di intestazione.** `crossbind()` aggiunge la regola per i file `.h`; un’altra li passerebbe a Babel o SWC, che non sanno analizzare il C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Altre intestazioni di isolamento.** Valori diversi da `same-origin` e `require-corp` in `devServer.headers` fermano una build multithread.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** La sua configurazione accetta `crossbind(nextConfig)` attorno a sé, non un plugin: vedi [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Un progetto completo: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
