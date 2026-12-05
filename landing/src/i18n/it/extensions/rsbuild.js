// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Italian, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` nell’elenco dei plugin di Rsbuild.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild compila con Rspack, su cui l’estensione webpack di crossbind compila la pagina: aggiunge la regola per i file di intestazione (header) e i file `.rs` e mette `crossbind.js` e `crossbind.wasm` accanto alla build di produzione. I server di sviluppo e di anteprima di Rsbuild inviano le intestazioni che isolano la pagina, e il server di sviluppo riceve il middleware che collega e serve il codice di raccordo (glue code) richiesto dal codice di avvio, e ricarica la pagina dopo una modifica a un sorgente nativo.',
    Replace: 'Sostituire',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Un’estensione chiamata `rsbuild` elencata in `crossbind.config.js`, con una propria integrazione, ne prende il posto.',
};
