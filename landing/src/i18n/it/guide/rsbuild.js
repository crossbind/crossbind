// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Italian, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Aggiungi crossbind a un progetto Rsbuild: crossbind() tra i plugin di Rsbuild, compilato sul suo Rspack, con le intestazioni dei server di sviluppo e di anteprima.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` tra i plugin di Rsbuild compila la pagina sul Rspack di Rsbuild, in ogni ambiente web, e dà ai server di sviluppo e di anteprima di Rsbuild ciò di cui la pagina ha bisogno. Accetta Rsbuild 2, con uno qualsiasi dei suoi plugin per framework.',
    'Set up': 'Configurazione',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Va nei `plugins` di Rsbuild, non in `tools.rspack`. Rspack senza Rsbuild lo accetta come fa Webpack: vedi [Webpack e Rspack](/guide/webpack-rspack/). Il resto del progetto è uguale per ogni bundler: [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Cosa aggiunge crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Gli import di file di intestazione (header) e di `.rs` diventano moduli in ogni ambiente web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` mette `crossbind.js` e `crossbind.wasm` accanto alla build.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` serve il codice di raccordo, lo ricollega e ricarica la pagina dopo una modifica al C++, e invia le intestazioni di isolamento; anche `rsbuild preview` le invia. In produzione le invia l’host: [Thread e worker](/guide/threads/#coop-coep).',
    'Check it': 'Verificare',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: la chiamata C++ della pagina restituisce un risultato, senza alcun 404 per `/crossbind.js` o `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` contiene `crossbind.js` e `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: la stessa pagina funziona dalla build.',
    Pitfalls: 'Insidie',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Il plugin tra gli strumenti di Rspack.** In `tools.rspack.plugins` compila, come l’integrazione di Webpack, ma i server di Rsbuild non ricevono né il middleware del codice di raccordo né le intestazioni: mettilo in `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Un ambiente server.** crossbind aggiunge la sua parte solo agli ambienti web: il C++ viene eseguito nel browser.',
};
