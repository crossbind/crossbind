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
    'Identity and extensions': 'Identité et extensions',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Donne son nom à la sortie (`lib<name>.a`) et au dossier `/opfs/<name>/` du navigateur.',
    'your package name': 'le nom de votre paquet',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Bibliothèques, sources de paquets, langages et extensions d’une app, chacune le `crossbind.extension.js` de son paquet appelé avec ses options, que `crossbind add` installe et liste. Les bibliothèques propres d’une bibliothèque viennent avec elle, et une bibliothèque multithread rend votre build `mt` ([Threads et workers](/guide/threading/#mt)). `cpp({ … })` expose à JavaScript vos propres fichiers d’en-tête C et C++ ([ci-dessous](#cpp)), `cargo({ … })` contient les crates qu’importe `cargo:` et `conan({ … })` les paquets qu’importe `conan:` : voir [Rust](/guide/rust/) et [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Une bibliothèque recompilée depuis les sources avec d’autres flags, et les bibliothèques et extensions laissées de côté, lues dans le seul projet en cours de build\u00a0: voir [Recompiler depuis les sources](/guide/libraries/#rebuild).',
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
    'Set it only when your layout differs.': 'Ne le définissez que si votre arborescence est différente.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker ne voit rien au-dessus du dossier du projet. Dans un monorepo, faites pointer `base` vers la racine du dépôt\u00a0:',
    'C and C++ headers': 'Fichiers d’en-tête C et C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Vos propres fichiers d’en-tête sont exposés à JavaScript par `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` installe et liste. Une bibliothèque qui fournit des fichiers d’en-tête l’apporte, si bien qu’un projet qui n’importe que les fichiers d’en-tête de ses bibliothèques ne liste rien de plus. Ses réglages sont les options de son appel :',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Les dossiers de vos fichiers d’en-tête et de vos modules SWIG (`.i`), relatifs à ce fichier.',
    'The endings of headers and of SWIG modules.': 'Les extensions des fichiers d’en-tête et des modules SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Les fichiers d’en-tête de vos bibliothèques qu’un paquet expose en entier dans ses addons Node.js, par chemin ou par nom de paquet.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'Ce dont SWIG a besoin pour lire les fichiers d’en-tête d’une bibliothèque, que la bibliothèque donne à cpp dans son propre `crossbind.extension.js` et qui ne s’applique qu’à ses fichiers d’en-tête : voir [Publication de paquets](/guide/publishing/#family).',
    Target: 'Cible',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "La clé `target` restreint ce qui est compilé. La plupart des projets ne définissent que `runtime`\u00a0: `'st'` (par défaut) ou `'mt'`. Le mode `mt` demande davantage à l’environnement d’exécution\u202f; consultez [Threads et workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Des paramètres pour certaines cibles seulement. Une entrée s’applique quand chaque champ qu’elle définit (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspond à la cible.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Son usage le plus courant, fournir des fichiers de données, a sa propre page\u00a0: [Fichiers de données](/guide/assets/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` dans `extensions` décrit une app (`target: { runtimeEnv: 'app' }`) par ses options\u00a0: son nom, son identifiant, son icône et sa fenêtre, les liens qui l’ouvrent et les raisons qu’elle donne pour les appareils. [Apps](/guide/apps/#config) liste chaque option. `extensions` liste aussi les autres extensions de l’app, chacune appelée avec ses options, comme `updater({ url, publicKey })`.",
    Export: 'Exporter',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'La clé `export` ne compte que si vous publiez un paquet\u00a0: elle décrit ce que reçoivent les personnes qui l’utilisent.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` pour C et C++. Une crate Rust liste à la place `rust({ crate: '.' })` dans ses `extensions` ([Publication de paquets](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Les noms de base des fichiers `.a` que produit le build, un par entrée.',
    'The include and library folder names inside `dist`.':
        'Les noms des dossiers d’inclusion et de bibliothèques dans `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Lie chaque archive en entier au lieu d’éliminer le code inutilisé. Ne l’utilisez que si des membres de l’archive s’enregistrent eux-mêmes depuis des initialiseurs statiques.',
    'TypeScript output': 'Sortie TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` enveloppe chaque type de retour généré dans `Promise<...>`, pour le mode worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Pour le développement de paquets\u00a0: écrit un seul `.d.ts` couvrant les fichiers d’en-tête publics et configure `package.json`, pour que les imports de `<pkg>/<any>.h` soient typés.',
    'The rest': 'Le reste',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Les extensions de fichier qui comptent comme sources C et C++ ; celles des fichiers d’en-tête et des modules SWIG relèvent de cpp ([ci-dessus](#cpp)).',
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
