// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in French, keyed by its English.
export default {
    'Build state and targets': 'État du build et cibles',
    'The state and target objects a build hook receives, and every built-in target.':
        'Les objets state et target que reçoit un hook de build, et toutes les cibles intégrées.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Un hook `crossbind.build.js` reçoit un objet `state` et un objet `target`. Cette page liste toutes les clés des deux, ainsi que les cibles intégrées.',
    'The state object': 'L’objet state',
    'state.config (the resolved configuration)': 'state.config (la configuration résolue)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'La sortie de `loadConfig()` dans `src/state/loadConfig.js`. Toutes les clés\u00a0:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:':
        'Conservé dans `.crossbind/cache.json` d’un build à l’autre\u00a0:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` compare le mtime à ce cache pour décider s’il faut recompiler une cible.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'En plus de `cache.json`, le build écrit des fichiers d’empreinte à côté de ses artefacts et traite une différence comme un défaut de cache, même quand l’artefact existe\u00a0:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'L’ensemble des fichiers de bridge de la bibliothèque Bridge (noms + contenus, et le `.key` de chaque bridge\u00a0: l’empreinte de ce à partir de quoi il a été créé, son fichier d’en-tête compris)\u00a0: une bibliothèque compilée à partir d’un ensemble de bridges plus petit, ou d’un fichier d’en-tête modifié depuis, ne peut donc pas satisfaire les builds suivants.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Les `emccFlags` de la configuration, qui alimentent aussi l’état de compilation (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Les entrées de l’édition de liens finale\u00a0: les `emccFlags` résolus, la liste des bibliothèques avec la taille et le mtime de chaque archive, la table des données préchargées, les ressources d’exécution intégrées à l’artefact (`assets/js-runtime` + `assets/cpp-runtime`, avec empreinte de contenu), et la disposition de l’édition de liens (quelles archives passent par `--whole-archive`\u00a0: basculer `export.wholeArchive` relance donc automatiquement l’édition de liens).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Ainsi, modifier les `emccFlags`, ajouter ou retirer un import de `.h`, recompiler un paquet de dépendance ou modifier la bibliothèque d’exécution de crossbind relance de lui-même l’édition de liens, sans vider `.crossbind`. `crossbind build` ne s’arrête pas non plus à un fichier dist existant\u00a0: l’empreinte de l’édition de liens décide, et un dist effacé force une nouvelle édition de liens. Ne videz `.crossbind` que lorsque la toolchain elle-même change (l’image Docker ou emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Chargé depuis `~/.crossbind/config.json`, fusionné avec les valeurs par défaut de `core/crossbind/src/utils/systemKeys.js`\u00a0:',
    'The target object': 'L’objet target',
    'A single entry from `state.targets[]`. Every key:':
        'Une seule entrée de `state.targets[]`. Toutes les clés\u00a0:',
    'The 32 built-in targets': 'Les 32 cibles intégrées',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Issues de `core/crossbind/src/utils/targets.js` (la source unique\u202f; state et le lanceur des binaires wasi la lisent tous deux)\u00a0:',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt n’a pas de runtimeEnv `edge`.** Les environnements d’exécution edge (Cloudflare Workers, Deno Deploy) n’exposent ni Web Workers ni SharedArrayBuffer. Voir [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64\u202f; mêmes axes)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Même forme que wasm32 ci-dessus, mais avec `arch: 'wasm64'`. Utilisé quand il vous faut plus de 4\u00a0GB de mémoire linéaire. La prise en charge par les navigateurs est partielle (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Builds à module unique** (`wasm32-wasip3`)\u00a0: `wasi` produit une commande et `http` un composant HTTP (un export `wasi:http/handler`) à partir des mêmes archives\u202f; les deux s’exécutent dans un environnement d’exécution WASI comme wasmtime, pas dans un hôte JS. Voir [Exécutables et WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android est toujours en `mt`.** Pas de variante monothread. API NDK 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS est toujours en `mt`.** Pas de variante monothread. Cible de déploiement iOS 15.1 (Xcode 27 n’accepte rien en dessous de 15.0\u202f; le minimum de React Native est 15.1)\u202f; bitcode intégré.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Les entrées de `targetSpecs[]` figurent sur la page de configuration\u00a0: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Quand vous écrivez un hook, voici quoi faire',
    'You want to': 'Vous voulez',
    'Use this': 'Utilisez ceci',
    'Read which target is being built': 'Savoir quelle cible est en cours de build',
    'Find where source code is': 'Trouver où se trouve le code source',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (les sources amont extraites arrivent ici)',
    'Find where artifacts go': 'Trouver où vont les artefacts',
    "Find a dep's installed headers/libs": 'Trouver les fichiers d’en-tête et bibliothèques installés d’une dépendance',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Ajouter un flag de configuration CMake (`-D…`) au build d’une recette',
    '`getBuildParams` return value': 'Valeur de retour de `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Ajouter un flag du compilateur aux sources que crossbind compile lui-même',
    'Add an emcc flag': 'Ajouter un flag emcc',
    'Inject env to the running Wasm': 'Injecter des variables d’environnement dans le Wasm en cours d’exécution',
    'Patch upstream source': 'Patcher les sources amont',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'Hook `replaceList` ou `sourceReplaceList(target, depPaths)` de `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Intégrer des fichiers de données au préchargement .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` ou `data: {}` de la variante de plateforme',
    'Run something before cmake': 'Exécuter quelque chose avant cmake',
};
