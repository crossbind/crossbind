// The guide's "Browser" page (src/guide/pages/browser.js) in French, keyed by its English.
export default {
    Browser: 'Navigateur',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly dans le navigateur\u00a0: mise en place, une page sans bundler, les workers et l’hébergement en production.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/guide/bundler-plugins/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'Dans le navigateur, votre C++ s’exécute en WebAssembly derrière un loader JavaScript. Un [plugin de bundler](/guide/bundler-plugins/) transforme chaque fichier d’en-tête que vous importez en module et ajoute le wasm à votre bundle\u202f; sans bundler, la CLI compile les deux pour une balise `<script>`.',
    Setup: 'Mise en place',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Un projet pour le navigateur a besoin du plugin de son bundler, d’un fichier `crossbind.config.js` à la racine et d’un fichier d’en-tête importé depuis le code de l’app. Le générateur de projet met en place les trois pour React, Vue ou Svelte avec Vite, React avec Rspack, ou une page sans bundler\u00a0:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/guide/bundler-plugins/)) and this config:':
        'Dans une app existante, ajoutez `crossbind()` à votre bundler ([Plugins de bundler](/guide/bundler-plugins/)) et cette configuration\u00a0:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'Le C++ se trouve dans `src/native`. Importez un fichier d’en-tête et appelez `initNative()` une fois\u00a0:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Les appels renvoient des promesses, car le module s’exécute par défaut dans un Web Worker\u202f; consultez [Workers et stockage](#runtime).',
    'No bundler': 'Sans bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Pour une page statique, le build passe par la CLI, et la page en charge le résultat avec une balise `<script>`. Faites pointer `paths.output` vers le dossier que vous servez, puis compilez pour le navigateur\u00a0:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Cette commande écrit `dist/my-app-wasm-wasm32-st-release.browser.js` et son fichier `.wasm`. Chargez le script avec une balise `<script>` classique\u00a0: il définit une fonction globale `initNative`. `path` indique où se trouvent les fichiers, par rapport à la page.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Sans bundler, le build expose à JavaScript chaque fichier `.h` de `src/native`, et la page n’accède à une bibliothèque qu’à travers votre propre fichier d’en-tête. Il n’y a ni serveur de développement ni recompilation à l’enregistrement.',
    'Workers and storage': 'Workers et stockage',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "Dans un navigateur, `initNative()` démarre le module dans un Web Worker. La page n’est jamais bloquée par le C++, et chaque appel renvoie une promesse, construction comprise (`await new X()`). Définissez `dts: 'promise'` dans `crossbind.config.js` pour que les types générés l’indiquent aussi.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Passez `useWorker: false` pour garder le module sur le thread de la page, où les appels renvoient directement leur valeur et où un appel long bloque la page\u00a0:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/filesystem/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threading/)).":
        "Les fichiers sous `/opfs/<app>/` survivent à un rechargement\u202f; OPFS a besoin du worker et n’est activé par défaut que dans les builds `mt`. Les fichiers sous `/memfs/<app>/` durent le temps de la session. Plus de détails dans [Fichiers](/guide/filesystem/). `useWorker` et `runtime: 'mt'` sont des choix indépendants ([Threads et workers](/guide/threading/)).",
    Development: 'Développement',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Le premier démarrage en développement compile dans Docker (ou sur un [runner distant](/guide/remote-builds/)) et prend un moment\u202f; les démarrages suivants réutilisent le cache de `.crossbind/`. Les serveurs de développement compilent en mode débogage, les builds de production en mode production.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Enregistrer un fichier d’en-tête, un fichier source C++ ou un fichier `.rs` dans `src/native` relance la compilation et recharge la page. Les serveurs de développement de Vite et de webpack, ainsi que `vite preview`, envoient les en-têtes COOP/COEP\u00a0: un build multithread fonctionne donc en local.',
    'Production build': 'Build de production',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/assets/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Un build de production (`vite build`, `rspack build` ou webpack) écrit `crossbind.js`, `crossbind.wasm` et, avec des [fichiers de données](/guide/assets/), `crossbind.data.txt` dans le dossier de sortie. Déployez-les avec le bundle. Ils se chargent depuis l’option `base` de Vite ou l’option `output.publicPath` de webpack\u00a0: une app servie sous un sous-chemin les trouve donc.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Un build monothread n’a besoin d’aucun en-tête HTTP particulier. Un build `runtime: 'mt'` a besoin de `SharedArrayBuffer`, que les navigateurs n’activent que sur une page en isolation cross-origin\u202f; le serveur de production doit donc envoyer\u00a0:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threading/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Sans eux, le module ne démarre pas\u202f; `crossOriginIsolated` doit valoir `true` dans la console de la page déployée. [Threads et workers](/guide/threading/#coop-coep) montre comment chaque serveur les envoie. GitHub Pages ne le permet pas\u00a0: un build multithread n’y fonctionne donc pas.',
    Limits: 'Limites',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** n’a ni exemple ni test dans le dépôt, et le plugin webpack ne fonctionne pas avec Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP en développement.** Les serveurs de développement envoient `Cross-Origin-Embedder-Policy: require-corp` pour tous les builds, y compris monothread\u00a0: une image ou un script d’une autre origine sans en-tête `Cross-Origin-Resource-Policy` ne se charge donc pas en développement, alors qu’il se charge en production.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Les fonctions de rappel (callbacks) synchrones vers le code de la page** ne traversent pas le worker\u00a0: concevez-les comme des allers-retours de promesses, ou définissez `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Apps complètes, chacune aussi disponible comme modèle du générateur de projet\u00a0: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) et [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
