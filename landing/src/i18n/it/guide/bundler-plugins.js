// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Italian, keyed by its English.
export default {
    'Bundler plugins': 'Plugin per bundler',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Un solo plugin per ogni strumento, crossbind(): negli elenchi dei plugin di Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild e Bun, attorno alle configurazioni di Metro e Next.js, e come si aggiunge un altro strumento.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Un solo plugin serve ogni strumento: `crossbind()`. Trasforma in un modulo JavaScript ogni file di intestazione (header) e ogni file `.rs` che importi. Per il web compila anche il wasm mentre sviluppi e lo emette con il tuo bundle; in un’app React Native sono le build Xcode e Gradle dell’app a compilare il codice nativo.',
    'What each tool takes': 'Cosa accetta ogni strumento',
    Tool: 'Strumento',
    'Where `crossbind()` goes': 'Dove va `crossbind()`',
    'Builds for': 'Compila per',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Browser](/guide/browser/) e [App](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Browser',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) e Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) e Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'attorno alla configurazione: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) e la build web di Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'attorno alla configurazione: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Browser, con Turbopack o webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Il primo uso di `crossbind()` da parte dello strumento decide quale integrazione risponde: crossbind include quelle di Vite, Rollup, Webpack, Rsbuild, esbuild, Metro e Next.js, e [un altro strumento](#own-plugin) si aggiunge tramite un’estensione. Ognuna legge il `crossbind.config.js` del progetto, o `crossbind.config.mjs`, dalla cartella in cui gira lo strumento. Una pagina senza bundler si compila invece con la CLI: vedi [Senza bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Sta accanto al plugin del tuo framework; React, Vue e Svelte non richiedono altro.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Quando il compilatore lo applica, `crossbind()` aggiunge la regola che trasforma in moduli i file di intestazione e i file `.rs`, oltre alle intestazioni COOP/COEP del server di sviluppo e al middleware che serve il modulo compilato. Un tuo blocco `devServer` resta com’è: le intestazioni di crossbind si aggiungono ai suoi `headers`, e il middleware di crossbind va prima dei tuoi `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack accetta lo stesso plugin tramite la sua API compatibile con Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Va nei `plugins` di Rsbuild stesso, non in `tools.rspack`: da lì compila la pagina con l’Rspack di Rsbuild, dà le intestazioni COOP/COEP ai server di sviluppo e di anteprima, e al server di sviluppo il middleware che serve il modulo compilato.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Per una semplice build Rollup o Rolldown. Rollup non ha un server di sviluppo: `rollup -c -w` ricompila il wasm quando cambia un file nativo, e nessuna pagina viene ricaricata.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'La fase di bundle scrive `crossbind.js` e `crossbind.wasm` nella cartella di output. Rollup da solo non ha un percorso base, quindi il codice generato li carica dalla radice del sito.',
    'esbuild and Bun': 'esbuild e Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun, dalla versione 1.2.22, accetta lo stesso plugin in `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Ogni build scrive `crossbind.js` e `crossbind.wasm` accanto al suo output, e la pagina li carica da `publicPath` o dalla radice del sito. Il server di esbuild non invia intestazioni, quindi una pagina multithread richiede un server che lo faccia.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro non ha un elenco di plugin, quindi `crossbind()` avvolge la sua configurazione, come wrapper più esterno. Si configura insieme al resto di un’app React Native: vedi [React Native](/guide/react-native/#metro), e [Expo](/guide/react-native/#expo) anche per la build web che produce.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Neanche Next.js ha un elenco di plugin, quindi `crossbind()` avvolge la sua configurazione, da Next 16 in poi, con Turbopack o webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'Il C++ gira nel browser, quindi chiamalo da un componente client (Client Component), con `initNative()` in un effetto. `next build` mette il modulo compilato in `/_next/static/crossbind/`, `next dev` lo serve quando la pagina lo chiede, e una pagina multithread riceve COOP/COEP su ogni route. Con Turbopack, `next dev` trova un nuovo import `cargo:` o un nuovo file di intestazione di un pacchetto dopo un riavvio.',
    'Another bundler': 'Un altro bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Uno strumento che crossbind non conosce si aggiunge tramite un’estensione che fornisce un oggetto `integration`: il suo campo `claims` indica quale primo uso di `crossbind()` appartiene al suo strumento, e la sua funzione `plugin(api)` crea il plugin dello strumento a partire dall’api che crossbind le passa. Uno strumento senza elenco di plugin accetta invece `crossbind(config)` attorno alla sua configurazione, tramite `wraps` e `wrap`. [Integrazioni](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) nel riferimento delle estensioni descrive il contratto, e `extensions/rollup` nel repository è la più piccola da copiare; elenca la tua in `extensions` di `crossbind.config.js`.',
};
