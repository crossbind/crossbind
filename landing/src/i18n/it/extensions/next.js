// The next extension's page, its README (extensions/next/README.md), in Italian, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` attorno a una configurazione Next.js, con Turbopack o webpack. Next.js 16 o versioni successive.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "Il C++ gira nel browser, quindi un componente che lo chiama è un componente client (`'use client'`) e chiama `initNative()` in un effetto.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Il wrapper aggiunge le regole di Turbopack e di webpack per i file di intestazione (header) e i file `.rs`, e trova il file di ogni importazione `cargo:` e del file di intestazione di ogni dipendenza. `next build` mette `crossbind.js` e `crossbind.wasm` sotto `/_next/static/crossbind/`, e `next dev` li serve da crossbind man mano che la pagina li chiede, ricollegati dopo una modifica. Una pagina multithread riceve le intestazioni che la isolano su ogni route. Turbopack prende le importazioni con nome al caricamento della configurazione, quindi con esso `next dev` ne trova una nuova dopo un riavvio.',
    Replace: 'Sostituire',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Un’estensione chiamata `next` elencata in `crossbind.config.js`, con una propria integrazione, ne prende il posto.',
};
