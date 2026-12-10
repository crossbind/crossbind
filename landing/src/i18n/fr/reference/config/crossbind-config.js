// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in French, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Donne son nom à la sortie, `lib<name>.a` et `<name>.xcframework`, et aux dossiers `/opfs/<name>/` et `/memfs/<name>/` du navigateur.',
    'your package name, else `crossbindsample`': 'le nom de votre paquet, sinon `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Bibliothèques, sources de paquets, langages et extensions d’une app, chacune le `crossbind.extension.js` de son paquet appelé avec ses options, que `crossbind add` installe et liste. Les bibliothèques propres d’une bibliothèque viennent avec elle, et une bibliothèque multithread rend votre build `mt` ([Threads et workers](/guide/threads/#mt)). `cpp({ … })` expose vos propres fichiers d’en-tête C et C++ ([ci-dessous](#cpp)), `cargo({ … })` contient les crates qu’importe `cargo:` et `conan({ … })` les paquets qu’importe `conan:`\u00a0: voir [Rust](/guide/rust/) et [Conan](/guide/conan/). Une extension peut aussi s’écrire dans la configuration elle-même, sous forme d’objet, avec la même structure que celui que donne le `crossbind.extension.js` d’un paquet ([Descripteur et rôles](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Les bibliothèques et les extensions que le projet exclut, par leur nom\u00a0: une bibliothèque que son graphe lierait, une extension qu’apporte le graphe, ou l’une des extensions propres à crossbind que possède une app, comme `menu`, avec ce que la page en appelle, ses commandes, ses stores et ses installateurs. Une option d’app que lit l’une d’elles arrête le build. Lu uniquement dans le projet en cours de build.',
    none: 'néant',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Les bibliothèques que le projet compile depuis les sources autrement que ne le disent leurs recettes, par leur nom, avec les clés de la recette, comme `zlib: { rebuild: true }` ou `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`\u00a0: voir [Recompiler depuis les sources](/guide/prebuilt-libraries/#rebuild) et [Personnaliser un build](/guide/customizing-a-build/). Une feature d’une bibliothèque que son auteur a laissée de côté va aussi ici, comme `gdal: { features: { gpsbabel: { getBuildParams } } }`, que le projet active dans l’appel de gdal. Lu uniquement dans le projet en cours de build\u00a0: dans le propre build d’une bibliothèque, une entrée qui modifie une dépendance est signalée, et arrête le build que lance npm avant la publication.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` installe une extension et la liste dans `extensions`\u202f; pour une bibliothèque, il installe aussi les paquets de plateforme des cibles du projet. Les extensions qu’apporte une extension viennent avec elle, dans un seul graphe issu de cette liste, dont les règles figurent dans [Le graphe](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Les features d’une bibliothèque sont ses parties optionnelles\u00a0: une liste les active, comme `gdal({ features: ['jpeg2000'] })`, et `{ curl: false }` en désactive une. Un précompilé auquel manque ce que demande le graphe est compilé une fois depuis les sources, avec ce qu’a demandé chaque déclarant.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Une source de paquets prend ses paquets comme paramètres de son appel\u00a0: `conan` une version, un intervalle Conan comme `'[>=1.3 <2]'` ou `{ version, options }`, et `cargo` une version ou `{ version, features, defaultFeatures }`, en apportant `rust` avec lui. Une bibliothèque ou une extension déclare ses propres paquets de la même façon, chaque source fusionne ce qu’on lui transmet, et le projet tranche là où deux déclarations divergent. Un import `conan:` ou `cargo:` non déclaré arrête le build. Leurs options\u00a0: [conan()](/reference/extension-options/conan/) et [rust() et cargo()](/reference/extension-options/rust/).",
    Paths: 'Chemins',
    'Always `import.meta.url`.': 'Toujours `import.meta.url`.',
    'The project root.': 'La racine du projet.',
    'the folder of `config`, else the current folder': 'le dossier de `config`, sinon le dossier courant',
    'A root above the project, for a monorepo (see below).':
        'Une racine au-dessus du projet, pour un monorepo (voir ci-dessous).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Les racines des sources C++, **un tableau**. Leur ordre détermine la priorité des inclusions. `cpp()` y trouve les fichiers d’en-tête et les modules SWIG, sauf si ses `paths` en disent autrement.',
    'The build cache.': 'Le cache de build.',
    'The staging folder.': 'Le dossier de préparation.',
    'Where the built files go.': 'L’emplacement des fichiers compilés.',
    'the same as `build`': 'identique à `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Le chemin de `CMakeLists.txt`. Ne le définissez que si votre arborescence est différente.',
    'They resolve in this order:': 'Ils se résolvent dans cet ordre\u00a0:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Avec `paths.config`, `paths.project` vaut par défaut son dossier.',
    'A `paths.project` given resolves to an absolute path.': 'Un `paths.project` donné se résout en chemin absolu.',
    'With neither, the project is the current folder.': 'Sans l’un ni l’autre, le projet est le dossier courant.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Tous les autres chemins, `base`, `cache`, `build`, `output`, `native` et `cmake`, se résolvent ensuite par rapport à `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker ne voit rien au-dessus du dossier du projet. Dans un monorepo, faites pointer `base` vers la racine du dépôt\u00a0:',
    'C and C++ headers': 'Fichiers d’en-tête C et C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Vos propres fichiers d’en-tête sont exposés à JavaScript par `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` installe et liste. Une bibliothèque qui fournit des fichiers d’en-tête l’apporte, si bien qu’un projet qui n’importe que les fichiers d’en-tête de ses bibliothèques ne liste rien de plus. Ses réglages sont les options de son appel\u00a0:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) liste toutes les options, avec leur valeur par défaut.',
    Target: 'Cible',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "La clé `target` restreint ce qui est compilé. La plupart des projets ne définissent que `runtime`\u00a0: `'st'` (par défaut) ou `'mt'`. Le mode `mt` demande davantage à l’environnement d’exécution\u202f; consultez [Threads et workers](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, monothread, ou `'mt'`, wasm multithread, qui a besoin de `SharedArrayBuffer`, et donc des en-têtes COOP/COEP, en production dans un navigateur ([Threads et workers](/guide/threads/)). Une bibliothèque d’`extensions` qui est `'mt'` le rend `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Le binaire que produit un build\u00a0: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` ou `'app'`. Généralement non défini\u00a0: les plugins de bundler choisissent le leur, et en ligne de commande, `-e` en choisit un ou plusieurs et l’emporte sur cette option. Sans l’un ni l’autre, `crossbind build` ne produit que les archives statiques dans `<paths.output>/prebuilt/<target>/`. `'node'` est un module wasm avec `-p wasm` et un addon Node-API avec `-p darwin`, `linux`, `linuxmusl` ou `win32`, et `'native'` un exécutable sur ces quatre plateformes. Avec `-p wasi`, `'wasi'` est une commande et `'http'` un composant de service wasi:http ([Exécutables et WASI](/guide/executables/)). `'app'` est l’hôte d’une app avec `-p darwin` ou `linux`, un projet Xcode avec `-p ios` et un projet Gradle avec `-p android`\u202f; défini ici, il fait aussi du build du plugin Vite celui de l’app ([Apps](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Des paramètres pour certaines cibles seulement. Une entrée s’applique quand chaque champ qu’elle définit (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspond à la cible.',
    'An entry applies where each of these it sets matches:':
        'Une entrée s’applique là où chacune des clés qu’elle définit correspond\u00a0:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` ou `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` ou `'x64'`",
    "`'st'` or `'mt'`": "`'st'` ou `'mt'`",
    "`'release'` or `'debug'`": "`'release'` ou `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` ou `'edge'`",
    'And its `specs`:': 'Et ses `specs`\u00a0:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flags du compilateur pour les sources que crossbind compile lui-même ([Points de remplacement](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flags `-s` et `-O` pour emcc, en wasm uniquement. Ils suivent le `-O3` par défaut\u00a0: `-Oz` ou `-Os` l’emporte donc.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flags ajoutés à l’édition de liens d’une commande wasi, sur la plateforme `'wasi'` uniquement ([Exécutables et WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Les bibliothèques système dont a besoin l’édition de liens native d’un addon, d’un exécutable ou d’une app, sur toutes les plateformes sauf `'wasm'` et `'wasi'`. Les flags des dépendances s’additionnent.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Variables d’environnement du module en cours d’exécution. Une valeur peut être une fonction de `(state, target)`, et la valeur de l’app l’emporte sur celle d’une dépendance.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Fichiers de données intégrés au préchargement `.data`, sous la forme `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Noms de `.a` retirés de la ligne d’édition de liens.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Sur la plateforme `'wasi'`, `env` et `data` forment aussi le contrat d’exécution du lanceur d’une commande `-bin`\u00a0: les dossiers de données deviennent des préouvertures `--dir`, et `env` l’environnement de l’invité, où `_CROSSBIND_DATA_PATH_` représente le `/data` monté.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Son usage le plus courant, fournir des fichiers de données, a sa propre page\u00a0: [Fichiers de données](/guide/data-files/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` dans `extensions` décrit une app (`target: { runtimeEnv: 'app' }`) par ses options\u00a0: son nom, son identifiant, son icône et sa fenêtre, les liens qui l’ouvrent et les raisons qu’elle donne pour les périphériques. [Paramètres de l’app](/reference/app/window/) liste chaque option. `extensions` liste aussi les autres extensions de l’app, chacune appelée avec ses options, comme `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Une option passée à `app()` que ne lisent ni crossbind ni aucune extension listée dans la configuration arrête le build.',
    Export: 'Exporter',
    '`export` matters only when you publish a package: it describes what its users receive.':
        'La clé `export` ne compte que si vous publiez un paquet\u00a0: elle décrit ce que reçoivent les personnes qui l’utilisent.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` pour C et C++. Une crate Rust liste à la place `rust({ crate: '.' })` dans ses `extensions` ([Publication de paquets](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Les noms de base des fichiers `.a` que produit le build, un par entrée.',
    'The include and library folder names inside `dist`.':
        'Les noms des dossiers d’inclusion et de bibliothèques dans `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Par défaut, seule l’archive de bridge générée est liée en entier, et toute autre archive est réduite à ce qu’atteint le bridge. `true` lie toutes les archives en entier\u00a0: dans une app, l’ancienne disposition\u202f; dans la propre configuration d’un paquet, pour les membres qui s’enregistrent eux-mêmes depuis des initialiseurs statiques et ne doivent jamais être éliminés.',
    'A library of its own C++:': 'Une bibliothèque de son propre C++\u00a0:',
    'TypeScript output': 'Sortie TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` type les bindings tels quels. `'promise'` enveloppe chaque type de retour généré dans `Promise<...>`, pour une app qui s’exécute avec `initNative({ useWorker: true })`, ou un autre bridge asynchrone, où chaque appel se résout plus tard. Les constructeurs restent typés comme synchrones dans les deux cas\u00a0: écrivez `await new X(...)`, qui ne fait rien dans un environnement d’exécution synchrone et est nécessaire derrière un worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Pour le développement de paquets\u00a0: écrit un seul `.d.ts` couvrant les fichiers d’en-tête publics et configure `package.json`, pour que les imports de `<pkg>/<any>.h` soient typés.',
    'The rest': 'Le reste',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Les extensions de fichier des sources C et C++\u202f; celles des fichiers d’en-tête et des modules SWIG relèvent de cpp ([ci-dessus](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Ne la définissez pas ici\u00a0: les hooks de build se trouvent dans [crossbind.build.js](/reference/config/crossbind-build/), qui est fusionné avec cette configuration.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Remplace la vérification qui détermine si une cible est activée, et qui, par défaut, regarde si sa sortie existe.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Le tag git où se trouvent les sources d’un paquet publié, vers lequel pointent les étapes de réédition des liens d’une bibliothèque LGPL, sous la forme `{repository}/tree/{tag}`. `{name}` et `{version}` sont ceux du paquet\u202f; un projet qui pose un tag une fois par version écrit `'v{version}'`. Le tag doit exister là où le dépôt est public.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'La propre commande WASI du projet en tant que commande npm\u00a0: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` fait du `main()` de `src/native`, que compile `crossbind build -p wasi -e wasi`, la commande npm `wordfreq-wasi`. Il faut `paths: { output: \'dist\' }` et, dans `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Exécutables et WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Les paramètres locaux (runner, équipe Xcode, wasi-sdk local) se trouvent dans `~/.crossbind/config.json`, jamais dans la configuration du projet. Quand plusieurs couches peuvent modifier un paramètre, utilisez la plus haute\u00a0: voir [Points de remplacement](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Hors de ce fichier\u00a0: les options d’exécution',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` dans `crossbind.config.js` n’a aucun effet. Les options d’exécution se passent à `initNative`\u00a0:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Toutes les options figurent dans [API d’exécution](/reference/js/init-native/#options). Celles qui changent le plus le comportement\u00a0: [Threads et workers](/guide/threads/) et [Fichiers](/guide/files/).',
};
