// The guide's "Introduction" page (src/guide/pages/introduction.js) in French, keyed by its English.
export default {
    Introduction: 'Introduction',
    Guide: 'Guide',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Ce que fait crossbind, ce qu’un seul import vous apporte et où s’exécute le résultat.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind compile le C++ et le Rust en WebAssembly, en addons Node-API et en bibliothèques natives iOS et Android, et les livre à JavaScript sous la forme d’un module ordinaire. Vous importez un fichier d’en-tête\u202f; les bindings sont générés à partir de celui-ci. Avec les mêmes sources, vous pouvez aussi créer des apps autour de votre propre page, et des exécutables qui se passent de JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Pas de code de liaison, pas de second système de build. Tout ce que déclare le fichier d’en-tête (fonctions, classes, héritage, surcharges, vecteurs, maps, enums) apparaît côté JavaScript sous les mêmes noms.',
    'One import, no glue': 'Un seul import, aucun code de liaison',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Placez votre C++ dans `src/native` et importez le fichier d’en-tête depuis JavaScript. Appelez `initNative()` une fois\u202f; dès que sa promesse est résolue, tout ce que déclare le fichier d’en-tête peut être appelé. Dans un navigateur, le module s’exécute par défaut dans un Web Worker, si bien que les appels renvoient des promesses.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust fonctionne de la même façon\u00a0: importez un fichier `.rs` de l’app, ou une crate de crates.io avec `cargo:`. Consultez la page [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Des bibliothèques que vous n’avez pas à compiler',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 bibliothèques C et C++ sont fournies précompilées dans les paquets `@crossbind/extension-<name>`\u00a0: GDAL, OpenSSL, SQLite, GEOS, PROJ et d’autres encore, compilées à partir des sources amont à des versions épinglées. Installez la variante pour votre plateforme et importez son fichier d’en-tête\u202f; seuls votre propre code et les bindings sont compilés, avant l’édition de liens finale.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Un seul appel à `initNative()` couvre tous les fichiers d’en-tête que vous importez. Pour en savoir plus\u00a0: [Bibliothèques précompilées](/guide/libraries/)\u202f; toutes les bibliothèques sont listées dans [Bibliothèques](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Le même import atteint deux registres\u00a0: une crate Rust de [crates.io](/guide/crates-io/) avec `cargo:`, et un paquet C ou C++ de [ConanCenter](/guide/conan/) avec `conan:`.',
    'Where the output runs': 'Où s’exécute le résultat',
    Platform: 'Plateforme',
    'What is produced': 'Ce qui est produit',
    '[Browser](/guide/browser/)': '[Navigateur](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly et un loader JavaScript, via votre bundler',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly, ou un addon Node-API natif',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly pour Cloudflare Workers, ou un composant `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'L’addon Node-API, chargé dans le processus principal',
    '[Apps](/guide/apps/)': '[Apps](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Une app macOS, Linux, Windows, iOS ou Android autour de votre page',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Code natif iOS et Android via JSI, sans wasm',
    '[Executables](/guide/executables/)': '[Exécutables](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Programmes natifs pour macOS, Linux et Windows, ou une commande WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Votre JavaScript reste le même sur toutes ces plateformes\u202f; seule la cible de build change. Les exécutables et les composants `wasi:http` s’exécutent sans hôte JavaScript.',
    'What ends up in your bundle': 'Ce qui se retrouve dans votre bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Seul le code qu’atteignent les fichiers d’en-tête importés est lié\u00a0: deux fonctions d’une grosse bibliothèque coûtent ces deux fonctions, pas toute la bibliothèque. Android fait exception\u00a0: ses builds lient des archives entières.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Ce que vous pouvez ajuster\u00a0: [Performances et taille](/guide/performance/).',
    'Two ways to use it': 'Deux façons de l’utiliser',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Écrire vous-même du C++ ou du Rust.** Vos propres sources dans `src/native`, importées par leur fichier d’en-tête. Idéal quand le travail a sa place côté natif\u00a0: tout un pipeline en un seul appel.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Appeler une bibliothèque précompilée depuis JavaScript.** Importez le fichier d’en-tête du paquet et appelez ses fonctions. Le moyen le plus rapide de commencer.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Les deux passent par la même fonction `initNative()` et se combinent librement dans un même projet.',
    'Why crossbind': 'Pourquoi crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Derrière l’import du fichier d’en-tête, crossbind distribue des bibliothèques natives pour les environnements d’exécution JavaScript\u00a0: des paquets versionnés, des binaires par cible, leurs dépendances, des recettes de build et des adaptateurs d’exécution.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Distribution selon la cible.** Une même famille de paquets contient les variantes WebAssembly, iOS, Android, bureau et WASI, et chaque build ne prend que celle de sa cible.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Résolution des dépendances natives.** Les paquets déclarent leurs dépendances natives, qui sont donc compilées et liées dans le bon ordre.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Un contrat de paquet reproductible.** Les recettes des bibliothèques épinglent les versions amont, les empreintes des sources et les licences.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Aucun code de liaison écrit à la main.** Fonctions, classes, enums, conteneurs et types de la bibliothèque standard sont exposés à JavaScript à partir du fichier d’en-tête que vous avez déjà.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ et Rust.** Importez de la même façon vos propres sources, une crate `cargo:` ou un paquet natif.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Intégrations et bibliothèques officielles.** Les plugins de bundler ne recompilent que ce qui a changé, et les bibliothèques précompilées apportent GDAL, SQLite, OpenSSL, GEOS, PROJ et d’autres encore.',
    'Limits worth knowing': 'Limites à connaître',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'Dans le navigateur, OPFS exige `useWorker: true`\u00a0: les navigateurs ne donnent un accès synchrone aux fichiers que dans les workers.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Les builds multithread pour le navigateur (`runtime: 'mt'`) exigent les en-têtes COOP/COEP en production. Le pool de threads compte deux workers par défaut\u202f; sa taille est configurable.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Les environnements edge comme Cloudflare Workers s’exécutent en monothread avec un système de fichiers en mémoire\u00a0: ni workers, ni OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Les builds Android lient des archives entières\u00a0: le code inutilisé n’y est pas éliminé.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Les builds iOS et macOS nécessitent Xcode sur un Mac, et iOS aussi CocoaPods. Pour ces plateformes, Rust nécessite un cargo local. Les commandes WASI nécessitent wasmtime dans le PATH.',
    'There is no performance claim: a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. The value is the libraries you would otherwise rewrite.':
        'Aucune promesse de performances\u00a0: une boucle écrite à la main en JavaScript compilé à la volée (JIT) peut égaler le même algorithme en Wasm. L’intérêt, ce sont les bibliothèques que vous devriez sinon réécrire.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 est en bêta\u00a0: les préversions (prereleases) n’offrent aucune garantie de compatibilité avant la première version stable.',
    'Every option and default is in [Configuration](/guide/configuration/), [Runtime API](/guide/runtime-api/) and [CLI](/guide/cli/).':
        'Chaque option et chaque valeur par défaut figurent dans [Configuration](/guide/configuration/), [API d’exécution](/guide/runtime-api/) et [CLI](/guide/cli/).',
    'Where to next': 'Et maintenant\u202f?',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Démarrage rapide](/guide/quick-start/)\u00a0: d’un dossier vide à une app qui fonctionne.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutoriel](/tutorial/)\u00a0: de courtes étapes qui s’exécutent dans votre navigateur, sans rien à installer.',
    '[C++](/guide/bindings/): the rules your headers follow, and the type table.':
        '[C++](/guide/bindings/)\u00a0: les règles que suivent vos fichiers d’en-tête, et le tableau des types.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Dépannage](/guide/troubleshooting/)\u00a0: les erreurs les plus courantes et leurs solutions.',
};
