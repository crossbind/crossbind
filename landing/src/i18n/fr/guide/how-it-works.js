// The guide's "How it works" page (src/guide/pages/how-it-works.js) in French, keyed by its English.
export default {
    'How it works': 'Fonctionnement',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Ce qui s’exécute quand vous compilez\u00a0: les cibles, les bridges, la frontière de la toolchain et le cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Vous n’appelez jamais le compilateur vous-même\u00a0: mieux vaut donc savoir ce que fait un build crossbind, de `crossbind build` jusqu’aux fichiers que récupère votre bundler.',
    'The pipeline': 'Le pipeline',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Configuration.** Le fichier `crossbind.config.js` est lu et fusionné avec les extensions que liste le projet et les paramètres locaux de `~/.crossbind/config.json`. Les dépendances des dépendances suivent\u202f; si l’une d’elles est multithread, le projet est compilé en `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Cibles.** Les options de la CLI restreignent la matrice des cibles aux combinaisons `{platform, arch, threading, output, buildType}` que cette machine peut compiler.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Bibliothèque.** Pour chaque cible, votre C++ est compilé en bibliothèque statique avec CMake ou configure\u00a0: dans Docker pour wasm, Android et WASI, via Xcode pour iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Bridges.** Chaque fichier d’en-tête importé devient une source de bridge qui enregistre ses bindings\u202f; c’est ce qui fait apparaître classes et fonctions dans JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Édition de liens.** Les archives sont liées dans le module wasm ou la commande WASI, l’archive d’une crate Rust est placée dans le dossier de préparation, et pour iOS, Xcode lie les archives que liste le build.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Loader.** Le loader JavaScript de l’environnement d’exécution est écrit à côté du binaire.',
    'Targets are the unit of work': 'La cible est l’unité de travail',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Après la configuration, tout se fait par cible, et la cible figure dans chaque nom de fichier\u00a0: `myapp-wasm-wasm32-st-release.browser.js`, c’est la plateforme, l’architecture, le runtime, le type de build et l’environnement d’exécution. Les builds `st` et `mt` ne peuvent donc pas être confondus, et les mélanger dans un même bundle provoque une erreur explicite.',
    'The JavaScript runtime layer': 'La couche d’exécution JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Le loader se compose d’un noyau commun et d’un petit adaptateur par environnement\u00a0: la façon de trouver les fichiers (des URL dans le navigateur, le système de fichiers dans Node.js et dans les environnements edge), OPFS et le montage de fichiers dans le navigateur, et le bridge vers un worker. `initNative()` se comporte donc de la même façon partout.',
    'Where the toolchain lives': 'Où s’exécute la toolchain',
    Target: 'Cible',
    'Runs in': 'S’exécute dans',
    Needs: 'Prérequis',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'l’image Docker épinglée par son digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, ou un wasi-sdk local s’il est configuré',
    'Docker or wasi-sdk 34+': 'Docker ou wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'la machine',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'L’image d’outils de Rust à côté de celle de la plateforme\u202f; l’hôte pour iOS et macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker\u202f; sur un Mac, la toolchain cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker voit la racine de l’espace de travail du projet – le dossier le plus proche en remontant qui contient un `pnpm-workspace.yaml` ou un `package.json` doté de `workspaces`, sinon le dossier du projet – et chaque paquet lié depuis l’extérieur de celle-ci, en lecture seule.',
    'Cache and rebuilds': 'Cache et recompilations',
    Path: 'Chemin',
    'What it holds': 'Contenu',
    'Safe to delete': 'Supprimable',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'cache de build\u00a0: sortie CMake, l’archive propre au projet, bridges générés, types générés',
    'yes; the next build remakes it': 'oui\u202f; le build suivant le recrée',
    "a library's static archive and headers, which other packages link against":
        'l’archive statique et les fichiers d’en-tête d’une bibliothèque, avec lesquels d’autres paquets font l’édition de liens',
    'yes, but dependents must rebuild': 'oui, mais les paquets dépendants doivent être recompilés',
    'what your app loads': 'ce que charge votre app',
    yes: 'oui',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Un build est ignoré quand sa sortie est plus récente que les sources. En développement, les plugins de bundler recompilent dès qu’un `.h` ou un `.cpp` change.',
    'When a change is not picked up': 'Quand une modification n’est pas prise en compte',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Redémarrez d’abord le serveur de développement. Un artefact périmé signifie presque toujours que la source est plus ancienne que la sortie, ou que `nativeDir` ne pointe pas là où vous le croyez.',
    'The override hierarchy': 'La hiérarchie des remplacements',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Pour modifier ce que fait le build, utilisez la couche la **plus haute** qui convient\u00a0: plus la couche est haute, plus la part du build à votre charge est réduite.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Restreindre les cibles compilées\u00a0: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Options du compilateur et de l’éditeur de liens\u00a0: `compileFlags` et `linkFlags` acceptent des listes ou des fonctions de la cible.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'À l’échelle du projet\u00a0: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Création de paquets\u00a0: les hooks de `library.recipe` – récupération des sources, correctifs, paramètres de build, bibliothèques supplémentaires.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'À l’échelle de la machine\u00a0: `~/.crossbind/config.json` (runner, équipe Xcode, wasi-sdk local).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Les couches un à trois sont décrites dans [Configuration](/reference/config/crossbind-config/), la quatrième dans [Publication de paquets](/guide/publishing-a-library/#build-hooks). Toutes les couches en détail\u00a0: [Points de remplacement](/reference/config/overrides/).',
};
