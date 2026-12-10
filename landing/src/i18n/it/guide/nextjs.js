// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Italian, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Aggiungi crossbind a un’app Next.js: crossbind(nextConfig) attorno alla sua configurazione, con Turbopack o webpack, con il C++ chiamato da un componente client.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js non ha un elenco di plugin, quindi `crossbind()` avvolge la sua configurazione, da Next 16 in poi, con Turbopack, il suo predefinito, o con webpack (`--webpack`). Il C++ viene eseguito nel browser, quindi lo chiama un componente client.',
    'Set up': 'Configurazione',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Una configurazione CommonJS lo accetta allo stesso modo, `module.exports = crossbind(nextConfig)`, e una configurazione che è una funzione resta tale: `crossbind((phase) => ({ ... }))`. App Router e Pages Router lo accettano allo stesso modo.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Chiama il C++ da un componente client, con `initNative()` in un effetto:',
    'What the wrapper adds': 'Cosa aggiunge il wrapper',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` mette `crossbind.js` e `crossbind.wasm` sotto `/_next/static/crossbind/`, che `next start` serve.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` serve il codice di raccordo di debug sotto `/_crossbind/`, ricollegato dopo una modifica al C++ quando la pagina lo richiede: ricarica la pagina.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Una pagina multithread, con `target.runtime: 'mt'`, riceve le intestazioni di isolamento su ogni route, da `next dev` e da `next start`. Un’esportazione statica (`output: 'export'`) non ha un server, quindi è il suo host a inviarle: [Thread e worker](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Accanto alle tue chiavi, il wrapper aggiunge `rules` e `resolveAlias` di Turbopack, l’hook `webpack`, con `next dev` una voce `rewrites` per `/_crossbind/:file`, gli `headers` di isolamento per una build `mt` e `compiler.runAfterProductionCompile`, che viene eseguito dopo il tuo.',
    'C++ on the server, and apps': 'C++ sul server, e app',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Il wrapper compila il wasm del browser. Un route handler o un componente server che ha bisogno del C++ sul server usa una build Node: vedi [Node.js](/guide/node/). `crossbind app build` crea un’app desktop o mobile dall’esportazione statica del sito, con il suo C++ eseguito in modo nativo nell’app: vedi [App](/guide/apps/), e [Lo strumento](/reference/cli/app/#tool) per come esegue Next.',
    'Check it': 'Verificare',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: la chiamata C++ restituisce un risultato, e il codice di raccordo risponde 200 su `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` contiene `crossbind.js` e `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: la stessa pagina funziona.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Entrambi di nuovo con `--webpack`, se il progetto compila con webpack.',
    Pitfalls: 'Insidie',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Un componente server che chiama il C++.** Chiamalo da un componente client, con `initNative()` in un effetto.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Un nuovo import con Turbopack.** Turbopack accetta gli import `cargo:` e i file di intestazione delle dipendenze al caricamento della configurazione: dopo averne aggiunto uno, riavvia `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Un altro nome host.** Next rifiuta i suoi file `/_next/*` a un server di sviluppo aperto con un nome host diverso dal proprio, come `127.0.0.1` per uno su `localhost`: apri l’host che stampa, oppure imposta `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 o precedente.** `crossbind(nextConfig)` richiede Next 16: il suo hook di build e la sua cartella di output di sviluppo.',
};
