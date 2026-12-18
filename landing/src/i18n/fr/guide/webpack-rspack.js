// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in French, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack et Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Ajoutez crossbind à un projet Webpack ou Rspack\u00a0: crossbind() dans les plugins, avec la règle du loader ainsi que les en-têtes et le middleware du serveur de développement.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack et Rspack acceptent le même `crossbind()` dans leurs plugins\u00a0: chacun appelle d’abord le `apply(compiler)` d’un plugin, et l’intégration webpack de crossbind répond à l’un comme à l’autre. Elle fait des fichiers d’en-tête et des fichiers `.rs` des modules, sert le module compilé depuis le serveur de développement avec les en-têtes d’isolation, et l’écrit à côté du build.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Si webpack et Rspack ont tous deux une configuration, définissez `page` sur l’outil voulu. Incluez la configuration Rspack quand vous choisissez `rspack`.',
    'Set up': 'Mise en place',
    'Add `crossbind()` to the plugins. In Rspack:': 'Ajoutez `crossbind()` aux plugins. Dans Rspack\u00a0:',
    'In Webpack, the same:': 'Dans Webpack, de même\u00a0:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Le reste du projet, son `crossbind.config.js`, le C++ dans `src/native` et le fichier d’en-tête qu’importe une page, est le même pour tous les bundlers\u00a0: voir [Navigateur](/guide/browser/#setup).',
    'What crossbind() adds': 'Ce qu’ajoute crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Quand le compilateur l’applique, `crossbind()` ajoute\u00a0:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'la règle dont le loader fait des fichiers d’en-tête et des fichiers `.rs` des modules, et résout les imports de crates `cargo:`, les imports de fichiers d’en-tête `conan:` et les imports nus de paquets Rust\u202f;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'les en-têtes d’isolation du serveur de développement et, devant votre propre middleware, celui qui lie et sert `/crossbind.js`, `/crossbind.wasm` et `/crossbind.data.txt`, en rechargeant la page après une modification sous `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'La bibliothèque d’exécution se charge depuis `output.publicPath` tel que webpack le résout, `auto` compris\u00a0: une app servie depuis `/app/` l’y trouve donc. Un build de production écrit `crossbind.js`, `crossbind.wasm` et, avec des [fichiers de données](/guide/data-files/), `crossbind.data.txt` à côté de la sortie de webpack.',
    'Your own devServer': 'Votre propre devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Votre propre bloc `devServer` reste tel quel\u00a0: crossbind ajoute ses en-têtes aux vôtres, et place son middleware devant ceux que fournit votre `setupMiddlewares`.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Un de vos en-têtes nommé `Cross-Origin-Opener-Policy` ou `Cross-Origin-Embedder-Policy` remplace celui de crossbind, et un build multithread a besoin qu’ils valent `same-origin` et `require-corp`. En production, c’est l’hébergeur qui les envoie\u00a0: [Threads et workers](/guide/threads/#coop-coep).',
    'Check it': 'Vérifier',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Le serveur de développement démarre, et la page se charge sans 404 pour `/crossbind.js` ni `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Enregistrer un fichier `.cpp` ou `.h` sous `src/native` recompile et recharge la page.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Le build de production écrit `dist/` avec `crossbind.js` et `crossbind.wasm`, et `crossbind.data.txt` quand des fichiers de données sont préchargés.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Un appel au C++ renvoie son résultat après `await initNative()`, et une page multithread a `crossOriginIsolated === true`.',
    Pitfalls: 'Pièges',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Votre propre règle pour les fichiers d’en-tête.** `crossbind()` ajoute la règle des fichiers `.h`\u202f; une autre les confierait à Babel ou SWC, qui ne savent pas analyser le C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**D’autres en-têtes d’isolation.** Des valeurs autres que `same-origin` et `require-corp` dans `devServer.headers` arrêtent un build multithread.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Sa configuration prend `crossbind(nextConfig)` autour d’elle, pas un plugin\u00a0: voir [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Un projet complet\u00a0: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
