// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in French, keyed by its English.
export default {
    'Bundler plugins': 'Plugins de bundler',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Un seul plugin pour tous les outils, crossbind()\u00a0: dans la liste des plugins de Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild et Bun, autour de la configuration de Metro et de Next.js, et comment un autre outil s’y ajoute.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Un seul plugin sert tous les outils\u00a0: `crossbind()`. Il transforme chaque fichier d’en-tête et chaque fichier `.rs` que vous importez en module JavaScript. Pour le Web, il compile aussi le wasm pendant que vous développez et l’émet avec votre bundle\u202f; dans une app React Native, ce sont les builds Xcode et Gradle de l’app qui compilent le code natif.',
    'What each tool takes': 'Ce qu’accepte chaque outil',
    Tool: 'Outil',
    'Where `crossbind()` goes': 'Où placer `crossbind()`',
    'Builds for': 'Compile pour',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Navigateur](/guide/browser/) et [Apps](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Navigateur',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) et Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) et Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'autour de la configuration\u00a0: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), et le build web d’Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'autour de la configuration\u00a0: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Navigateur, avec Turbopack ou webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'La première utilisation de `crossbind()` par l’outil détermine l’intégration qui y répond\u00a0: crossbind fournit celles de Vite, Rollup, Webpack, Rsbuild, esbuild, Metro et Next.js, et [un autre outil](#own-plugin) s’ajoute par une extension. Chacune lit le fichier `crossbind.config.js`, ou `crossbind.config.mjs`, du projet, dans le dossier où l’outil s’exécute. Une page sans bundler se compile plutôt avec la CLI\u00a0: consultez [Sans bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Il se place à côté du plugin de votre framework\u202f; React, Vue et Svelte n’ont besoin de rien d’autre.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Quand le compilateur l’applique, `crossbind()` ajoute la règle qui fait des fichiers d’en-tête et des fichiers `.rs` des modules, ainsi que les en-têtes COOP/COEP du serveur de développement et le middleware qui sert le module compilé. Votre propre bloc `devServer` reste tel quel\u00a0: les en-têtes de crossbind s’ajoutent à ses `headers`, et le middleware de crossbind passe avant vos `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack accepte le même plugin grâce à son API compatible avec Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Il se place dans les `plugins` de Rsbuild lui-même, pas dans `tools.rspack`\u00a0: de là, il compile la page avec le Rspack de Rsbuild, fournit COOP/COEP aux serveurs de développement et de prévisualisation, et au serveur de développement le middleware qui sert le module compilé.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Pour un build Rollup ou Rolldown simple. Rollup n’a pas de serveur de développement\u00a0: `rollup -c -w` recompile le wasm quand un fichier natif change, et rien ne recharge la page.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'L’étape de bundle écrit `crossbind.js` et `crossbind.wasm` dans le dossier de sortie. Rollup seul n’a pas de chemin de base\u00a0: le code généré les charge donc depuis la racine du site.',
    'esbuild and Bun': 'esbuild et Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun, à partir de la version 1.2.22, accepte le même plugin dans `Bun.build`\u00a0:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Chaque build écrit `crossbind.js` et `crossbind.wasm` à côté de sa sortie, et la page les charge depuis `publicPath`, ou depuis la racine du site. Le serveur intégré d’esbuild n’envoie aucun en-tête HTTP\u00a0: une page multithread a donc besoin d’un serveur qui les envoie.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro n’a pas de liste de plugins\u00a0: `crossbind()` enveloppe donc sa configuration, et doit être la surcouche la plus externe. Il se met en place avec le reste d’une app React Native\u00a0: consultez [React Native](/guide/react-native/#metro), et [Expo](/guide/react-native/#expo) pour le build web qu’il produit aussi.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js n’a pas non plus de liste de plugins\u00a0: `crossbind()` enveloppe donc sa configuration, à partir de Next 16, avec Turbopack ou webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'Le C++ s’exécute dans le navigateur\u00a0: appelez-le donc depuis un composant client (Client Component), avec `initNative()` dans un effet. `next build` place le module compilé sous `/_next/static/crossbind/`, `next dev` le sert à la demande de la page, et une page multithread reçoit COOP/COEP sur chaque route. Avec Turbopack, `next dev` ne voit un nouvel import `cargo:` ou un nouveau fichier d’en-tête de paquet qu’après un redémarrage.',
    'Another bundler': 'Un autre bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Un outil que crossbind ne connaît pas s’ajoute par une extension qui fournit une `integration`\u00a0: son champ `claims` indique quelle première utilisation de `crossbind()` revient à son outil, et sa fonction `plugin(api)` crée le plugin de l’outil à partir de l’API que crossbind lui transmet. Un outil sans liste de plugins prend plutôt `crossbind(config)` autour de sa configuration, via `wraps` et `wrap`. La section «\u00a0[Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations)\u00a0» de la référence des extensions décrit le contrat, et `extensions/rollup`, dans le dépôt, est la plus petite à copier\u202f; déclarez la vôtre dans les `extensions` du fichier `crossbind.config.js`.',
};
