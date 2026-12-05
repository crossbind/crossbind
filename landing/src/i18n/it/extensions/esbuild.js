// The esbuild extension's page, its README (extensions/esbuild/README.md), in Italian, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": '`crossbind()` nell’elenco dei plugin di esbuild, e di Bun.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Il plugin trasforma le importazioni di file di intestazione (header) e di file `.rs` in moduli, e un’importazione `cargo:` o il file di intestazione di una dipendenza nel suo file. Dopo ogni build mette `crossbind.js` e `crossbind.wasm` accanto all’output della build, o dove indica `crossbind.config.js`, e la pagina li carica da `publicPath`, o dalla radice. Il server di esbuild non invia intestazioni, quindi una pagina multithread ha bisogno di un server che la isoli.',
    Replace: 'Sostituire',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Un’estensione chiamata `esbuild` elencata in `crossbind.config.js`, con una propria integrazione, ne prende il posto.',
};
