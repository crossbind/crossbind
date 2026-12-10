// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in French, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Compile le code natif du projet pour chaque plateforme, architecture et runtime.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` compile le code natif du projet. Les plugins de bundler et React Native l’exécutent pour vous.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, ou `host` pour la plateforme de bureau de cette machine.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` et `ios`\u202f; les plateformes de bureau ne sont compilées que si elles sont nommées',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` ou `x64`.',
    'every arch but `wasm64`': 'toutes les architectures sauf `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (monothread) ou `mt` (multithread).',
    both: 'les deux',
    '`release` or `debug`.': '`release` ou `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Les binaires à produire\u00a0: `browser`, `edge`, `node`, `native`, `wasi`, `http` ou `app`. Voir ci-dessous.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` de `crossbind.config.js`\u202f; sans cette clé, seulement les archives',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compile depuis les sources, dans `.crossbind/deps/`, toutes les dépendances avec `all`, ou celles qui sont nommées (séparées par des virgules). `CROSSBIND_REBUILD_DEPS` fait de même.',
    'the prebuilt dependencies': 'les dépendances précompilées',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Expose aussi à JavaScript ce qu’importe le JavaScript de l’app dans un module `browser` et écrit `browser/imports.json`, pour une page qui résout elle-même ses imports, comme le fait le playground. Avec un bundler, le plugin s’en charge.',
    'a `browser` module binds only the headers in `paths.native`':
        'un module `browser` n’expose que les fichiers d’en-tête de `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Une option de liste accepte des virgules ou des répétitions\u00a0: `-p darwin,linux` ou `-p darwin -p linux`. Toutes les combinaisons n’existent pas\u00a0: `android`, `ios` et les plateformes de bureau ne se compilent qu’en `mt`, `wasi` et `edge` sont monothread, et `ios` et `darwin` ne se compilent que sur un Mac (ailleurs, elles sont ignorées).',
    'What `-e` makes on each platform:': 'Ce que produit `-e` sur chaque plateforme\u00a0:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Sur `wasm`\u00a0: `browser`, `edge` et `node` produisent chacun un module et son loader.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Sur une plateforme de bureau\u00a0: `node` produit un addon Node-API, `native` un exécutable.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Sur `wasi`\u00a0: `wasi` produit une commande, `http` un composant wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Sur toute plateforme d’app\u00a0: `app` produit l’app sans sa page, que `app build` ajoute. Il s’agit de l’app elle-même sur `darwin`, `linux` et `win32`, et d’un projet Xcode ou Gradle sur `ios` et `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android et iOS n’acceptent aucune autre valeur\u00a0: React Native lie leurs archives.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Plus de détails dans [Navigateur](/guide/browser/), [Node.js](/guide/node/) et [Exécutables](/guide/executables/).',
    '**What it touches:**': '**Ce à quoi elle touche\u00a0:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Chaque étape s’exécute dans un conteneur de l’image épinglée de la toolchain, ou là où l’envoient les [builds distants](/guide/remote-builds/). `ios` et `darwin` se compilent avec Xcode sur le Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Elle écrit le cache dans `.crossbind/`, le dossier de sortie (`paths.output`, par défaut `.crossbind/build`) et des caches partagés dans `~/.crossbind/cache/`, que vous pouvez supprimer dès qu’aucun build n’est en cours\u202f; un conteneur `DOCKER_EXEC` est ensuite recréé.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Dans un projet qui utilise des paquets Conan ou des crates, `conan.lock` et `crossbind.cargo.lock` apparaissent à côté de sa configuration.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Elle télécharge les crates, les paquets Conan et les sources dont un build a besoin.',
};
