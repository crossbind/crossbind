// The vite extension's page, its README (extensions/vite/README.md), in Italian, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` nell’elenco dei plugin di Vite: la pagina di una build web, quella di un’app e quella di un’anteprima.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Una pagina importa un file di intestazione (header) come modulo, come fa `import { initNative, Native } from './native/native.h'`. `vite` serve il codice di raccordo (glue code) richiesto dal codice di avvio della pagina, ricollegato dopo una modifica al codice nativo, e `vite build` mette `crossbind.js` e `crossbind.wasm` accanto alla pagina.",
    Builds: 'Build',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Una build web: wasm per un browser, multithread dove lo chiede `crossbind.config.js`, che il server di sviluppo e `vite preview` servono con le intestazioni che isolano la pagina.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'La build di un’app, quando `crossbind app build` e `crossbind app dev` eseguono Vite: l’host dell’app, e la sessione che apre l’app e la riapre dopo una modifica nativa.',
    'A preview, which `crossbind app preview` runs.': 'Un’anteprima, eseguita da `crossbind app preview`.',
    Replace: 'Sostituire',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Un’estensione chiamata `vite` elencata in `crossbind.config.js`, con una propria integrazione, ne prende il posto.',
};
