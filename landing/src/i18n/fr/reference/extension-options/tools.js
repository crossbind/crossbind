// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in French, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Navigateur, apps',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup et Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild et Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Navigateur, apps via `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'autour de la configuration\u00a0: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), et le build web d’Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'autour de la configuration\u00a0: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Navigateur avec Turbopack ou webpack, apps à partir de son export statique',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'La première utilisation de `crossbind()` par l’outil détermine l’intégration qui y répond\u00a0: crossbind fournit celles de Vite, Rollup, Webpack, Rsbuild, esbuild, Metro et Next.js, et [un autre outil](#own-plugin) s’ajoute par une extension. Chacune lit le fichier `crossbind.config.js`, ou `crossbind.config.mjs`, du projet, dans le dossier où l’outil s’exécute, et la page de chaque outil dans le guide la met en place. Une page est compilée pour le [navigateur](/guide/browser/), et pour une [app](/guide/apps/) quand `crossbind app` lance l’outil ([L’outil](/reference/cli/app/#tool)). Une page sans bundler se compile plutôt avec la CLI\u00a0: consultez [Sans bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Un autre bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Un outil que crossbind ne connaît pas s’ajoute par une extension qui fournit une `integration`\u00a0: son champ `claims` indique quelle première utilisation de `crossbind()` revient à son outil, et sa fonction `plugin(api)` crée le plugin de l’outil à partir de l’api que crossbind lui transmet. Un outil sans liste de plugins prend plutôt `crossbind(config)` autour de sa configuration, via `wraps` et `wrap`. [Intégrations](/reference/extension-api/languages/#integrations), dans la référence des extensions, décrit le contrat, et `extensions/rollup`, dans le dépôt, est la plus petite à copier\u202f; déclarez la vôtre dans les `extensions` du fichier `crossbind.config.js`.',
    Browser: 'Navigateur',
};
