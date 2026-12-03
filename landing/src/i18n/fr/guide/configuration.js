// The guide's "Configuration" page (src/guide/pages/configuration.js) in French, keyed by its English.
export default {
    Configuration: 'Configuration',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Tout ce que peut déclarer le fichier crossbind.config.js, et comment ses chemins sont résolus.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'Le fichier `crossbind.config.js` se trouve à la racine de votre projet et configure le build. Les options d’exécution, elles, se passent à `initNative(opts)`. La plupart des projets n’ont besoin que des lignes ci-dessous.',
    'The minimum': 'Le minimum',
    'Always set paths.config': 'Définissez toujours paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Les chemins relatifs se résolvent à partir de ce fichier. Sans cette clé, un build lancé depuis un autre dossier cherche vos sources au mauvais endroit.',
    'Identity and dependencies': 'Identité et dépendances',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Donne son nom à la sortie (`lib<name>.a`) et au dossier `/opfs/<name>/` du navigateur.',
    'your package name': 'le nom de votre paquet',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Les configurations d’autres paquets, chacune importée d’une variante de plateforme comme `@crossbind/port-*-wasm/crossbind.config.js`, une par plateforme que vous compilez. Leurs propres dépendances suivent, et une dépendance multithread fait passer votre build en `mt` ([Threads et workers](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'Ce que le projet prend en dehors de npm\u00a0: `packages.cargo` contient les crates importées avec `cargo:` (nom de la crate et spécification de dépendance Cargo), `packages.conan` les paquets importés avec `conan:`. Consultez [Rust](/guide/rust/) et [Conan](/guide/conan/).',
    Paths: 'Chemins',
    'Always `import.meta.url`.': 'Toujours `import.meta.url`.',
    'The project root.': 'La racine du projet.',
    'the folder of `config`': 'le dossier de `config`',
    'A root above the project, for a monorepo (see below).':
        'Une racine au-dessus du projet, pour un monorepo (voir ci-dessous).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Les racines des sources C++, **un tableau**. Leur ordre détermine la priorité des inclusions.',
    'The build cache.': 'Le cache de build.',
    'The staging folder.': 'Le dossier de préparation.',
    'Where the built files go.': 'L’emplacement des fichiers compilés.',
    'the same as `build`': 'identique à `build`',
    'Set them only when your layout differs.': 'Ne les définissez que si votre arborescence est différente.',
    'derived from `native`': 'dérivés de `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker ne voit rien au-dessus du dossier du projet. Dans un monorepo, faites pointer `base` vers la racine du dépôt\u00a0:',
    Target: 'Cible',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "La clé `target` restreint ce qui est compilé. La plupart des projets ne définissent que `runtime`\u00a0: `'st'` (par défaut) ou `'mt'`. Le mode `mt` demande davantage à l’environnement d’exécution\u202f; consultez [Threads et workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Des paramètres pour certaines cibles seulement. Une entrée s’applique quand chaque champ qu’elle définit (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspond à la cible.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Son usage le plus courant, fournir des fichiers de données, a sa propre page\u00a0: [Fichiers de données](/guide/assets/).',
    App: 'App',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "La clé `app` décrit une app (`target: { runtimeEnv: 'app' }`)\u00a0: son nom, son identifiant, son icône et sa fenêtre, les liens qui l’ouvrent, les raisons qu’elle donne pour accéder aux périphériques, et ses mises à jour. La page [Apps](/guide/apps/#config) liste toutes les clés. La clé `extensions` liste les extensions de l’app, chacune issue du fichier `crossbind.extension.js` de son paquet.",
    Export: 'Exporter',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'La clé `export` ne compte que si vous publiez un paquet\u00a0: elle décrit ce que reçoivent les personnes qui l’utilisent.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` pour le C et le C++, ou `'cargo'` pour une crate Rust compilée par plateforme.",
    '`cargo` only: the folder that holds `Cargo.toml`.':
        'Pour `cargo` uniquement\u00a0: le dossier qui contient `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Les noms de base des fichiers `.a` que produit le build, un par entrée.',
    'The include and library folder names inside `dist`.':
        'Les noms des dossiers d’inclusion et de bibliothèques dans `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Des classes `Vec<T>` supplémentaires à exposer sans toucher au code source Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Lie chaque archive en entier au lieu d’éliminer le code inutilisé. Ne l’utilisez que si des membres de l’archive s’enregistrent eux-mêmes depuis des initialiseurs statiques.',
    'TypeScript output': 'Sortie TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` enveloppe chaque type de retour généré dans `Promise<...>`, pour le mode worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Pour le développement de paquets\u00a0: écrit un seul `.d.ts` couvrant les fichiers d’en-tête publics et configure `package.json`, pour que les imports de `<pkg>/<any>.h` soient typés.',
    'The rest': 'Le reste',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Les extensions de fichier qui comptent comme fichiers d’en-tête, sources et modules SWIG.',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Ne la définissez pas ici\u00a0: les hooks de build se trouvent dans `crossbind.build.js`, qui est fusionné avec cette configuration.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Remplace la vérification qui détermine si une cible est activée, et qui, par défaut, regarde si sa sortie existe.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Les paramètres locaux (runner, équipe Xcode, wasi-sdk local) se trouvent dans `~/.crossbind/config.json`, jamais dans la configuration du projet. Quand plusieurs couches peuvent modifier un paramètre, utilisez la plus haute\u00a0: consultez la [hiérarchie des remplacements](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Hors de ce fichier\u00a0: les options d’exécution',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` dans `crossbind.config.js` n’a aucun effet. Les options d’exécution se passent à `initNative`\u00a0:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Toutes les options figurent dans [API d’exécution](/guide/runtime-api/#options). Celles qui changent le plus le comportement\u00a0: [Threads et workers](/guide/threading/) et [Fichiers](/guide/filesystem/).',
};
