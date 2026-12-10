// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Italian, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Browser, app',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup e Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild e Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Browser, app tramite `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'attorno alla configurazione: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) e la build web di Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'attorno alla configurazione: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Browser con Turbopack o webpack, app dalla sua esportazione statica',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Il primo uso di `crossbind()` da parte dello strumento decide quale integrazione risponde: crossbind include quelle di Vite, Rollup, Webpack, Rsbuild, esbuild, Metro e Next.js, e [un altro strumento](#own-plugin) si aggiunge tramite un’estensione. Ognuna legge il `crossbind.config.js` del progetto, o `crossbind.config.mjs`, dalla cartella in cui gira lo strumento, e la pagina di ogni strumento nella guida spiega come configurarla. Una pagina viene compilata per il [browser](/guide/browser/), e per un’[app](/guide/apps/) quando `crossbind app` esegue lo strumento ([Lo strumento](/reference/cli/app/#tool)). Una pagina senza bundler si compila invece con la CLI: vedi [Senza bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Un altro bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Uno strumento che crossbind non conosce si aggiunge tramite un’estensione che fornisce un oggetto `integration`: il suo campo `claims` indica quale primo uso di `crossbind()` appartiene al suo strumento, e la sua funzione `plugin(api)` crea il plugin dello strumento a partire dall’api che crossbind le passa. Uno strumento senza elenco di plugin accetta invece `crossbind(config)` attorno alla sua configurazione, tramite `wraps` e `wrap`. [Integrazioni](/reference/extension-api/languages/#integrations) nel riferimento delle estensioni descrive il contratto, e `extensions/rollup` nel repository è la più piccola da copiare; elenca la tua in `extensions` di `crossbind.config.js`.',
    Browser: 'Browser',
};
