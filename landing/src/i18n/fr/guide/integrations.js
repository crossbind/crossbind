// The Integrations page of the guide (src/guide/pages/integrations.js) in French, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Intégrations',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Les bundlers, frameworks mobiles et de bureau, environnements d’exécution et registres de paquets avec lesquels crossbind fonctionne, chacun avec un lien vers sa mise en place.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Les outils avec lesquels crossbind fonctionne, du bundler de votre projet au registre d’où vient votre code natif.',
    Bundlers: 'Bundlers',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Enregistrer un fichier natif recompile le wasm et recharge la page',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() dans ses plugins, qui ajoute la règle du loader et les en-têtes du serveur de développement',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Le même crossbind(), via l’API de Rspack compatible avec Webpack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() dans les plugins de Rsbuild, avec le middleware et les en-têtes de son serveur de développement',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() dans un simple build Rollup ou Rolldown',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() dans les plugins d’esbuild, avec le code de liaison écrit à côté du build',
    "The same crossbind() in Bun.build's plugins": 'Le même crossbind() dans les plugins de Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) autour de sa configuration, sous Turbopack ou webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Transforme les imports de fichiers d’en-tête, `.i` et `.rs` en modules pendant que Metro construit le bundle',
    'The CLI builds a loader and its wasm for a classic script tag':
        'La CLI compile un loader et son wasm pour une balise script classique',
    'Mobile and desktop': 'Mobile et bureau',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Votre C++ s’exécute en code natif sur iOS et Android, appelé via JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Les mêmes paquets et un config plugin, dans un build de développement, car Expo Go ne peut pas charger de C++',
    'The main process loads your C++ as a Node-API addon':
        'Le processus principal charge votre C++ comme addon Node-API',
    Runtimes: 'Environnements d’exécution',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, ou un addon Node-API pour la mémoire native et l’accès au système',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Le Worker importe le loader et son wasm, et Wrangler les intègre tous deux au bundle',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Exécute du C et du C++ compilés en commande WASI, et sert un composant WASI HTTP',
    'Serves the same WASI HTTP component with `spin up`': 'Sert le même composant WASI HTTP avec `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Sert le même composant WASI HTTP avec `wash dev`',
    'Package registries': 'Registres de paquets',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'Les ports crossbind\u00a0: {count} bibliothèques C et C++, précompilées à partir de sources amont épinglées',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Des crates déclarées dans `cargo({ … })` et importées avec `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Des paquets déclarés dans `conan({ … })`, compilés depuis les sources pour chaque cible',
    'Coding agents': 'Agents de codage',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Apprend à un agent de codage à juger si crossbind convient, à choisir l’intégration et à vérifier le build',
    '[{name}]({href}): {summary}': '[{name}]({href})\u00a0: {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Sans bundler',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'Skill crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Un bundler qui n’a pas de plugin ici peut quand même piloter le build\u00a0: [Un autre bundler](/guide/bundler-plugins/#own-plugin) liste les fonctions qu’appelle un plugin. Pour tout le reste, posez la question dans [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
