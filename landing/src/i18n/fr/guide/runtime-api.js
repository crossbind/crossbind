// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in French, keyed by its English.
export default {
    'Runtime API': 'API d’exécution',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) en détail\u00a0: d’où elle vient, toutes les options qu’elle prend et le module avec lequel elle se résout.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` démarre l’environnement d’exécution natif et se résout avec le module. Chaque module généré l’exporte, et un seul appel sert tous les imports natifs de l’app. Ses options sont des choix d’exécution\u00a0: le fichier `crossbind.config.js` ne les atteint pas, hormis l’option `env` du build.',
    'The 30-second model': 'Le principe en 30 secondes',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'À la compilation, `crossbind build` (ou votre plugin de bundler) compile le code natif comme le prévoit le fichier `crossbind.config.js`. À l’exécution, votre app appelle `initNative()` une fois\u202f; dès que sa promesse est résolue, tous les bindings sont prêts.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Les imports nommés valent `null` jusqu’à ce que la promesse soit résolue. Un module importé après le démarrage de l’environnement d’exécution est exposé dès son chargement.',
    'Where it comes from': 'D’où elle vient',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Avec un plugin de bundler, importez-la depuis n’importe quel fichier d’en-tête, fichier `.rs`, crate `cargo:` ou fichier d’en-tête `conan:` que vous importez déjà\u00a0: tous exportent la même fonction. Le premier appel démarre l’environnement d’exécution et expose chaque module importé. Les appels suivants se résolvent avec le même module et ignorent leurs options.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Sans bundler, importez le loader issu du build depuis le dossier de sortie (`paths.output`, ici `dist`) et appelez son export par défaut. Les builds Node.js et edge écrivent aussi un module ES par environnement d’exécution, qui exporte `initNative` et chaque nom exposé\u00a0: `node/wasm.mjs`, `node/napi.mjs` et `edge/wasm.mjs`. Sur une simple page, une balise `<script>` qui charge le loader du navigateur définit une fonction `initNative` globale.',
    Options: 'Options',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Les environnements d’exécution wasm (navigateur, Node.js et edge) prennent les mêmes options, avec des valeurs par défaut différentes. Un environnement ignore une option dont il n’a pas l’usage.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Navigateur\u00a0: exécute le module dans un Web Worker, si bien que chaque appel renvoie une promesse ([mode worker](#worker)). OPFS en a besoin.',
    '`true` where `Worker` exists, as in every browser': '`true` là où `Worker` existe, comme dans tout navigateur',
    'Browser, worker mode: the script the worker starts from.':
        'Navigateur, mode worker\u00a0: le script à partir duquel démarre le worker.',
    'the loader script': 'le script du loader',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Navigateur\u00a0: monte le système de fichiers d’origine privé (OPFS) sur `/opfs`, dans le worker uniquement. Voir [Fichiers](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` dans un build navigateur `mt`, `false` dans un build `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Variables d’environnement du processus natif, fusionnées par-dessus celles du build. `_CROSSBIND_DATA_PATH_` dans une valeur devient le dossier de données.',
    "the build's `env`": 'l’option `env` du build',
    'Receives each line the C++ writes to stdout.': 'Reçoit chaque ligne que le C++ écrit sur stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` avec le préfixe `wasm stdout:`',
    'Receives each line written to stderr.': 'Reçoit chaque ligne écrite sur stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` avec le préfixe `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'S’exécute une fois l’environnement d’exécution prêt, avant que la promesse soit résolue.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Instancie un module que vous détenez déjà au lieu de récupérer le `.wasm`. Les environnements edge en ont besoin\u202f; `dist/edge/wasm.mjs` la passe pour vous.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Où le loader trouve ses fichiers `.wasm`, de données et de worker\u00a0: une URL, un chemin depuis la racine ou un chemin relatif à la page.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'la base du bundler\u202f; `/` sur une simple page\u202f; le dossier du loader dans Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Noms des fichiers sous `path`. Un plugin de bundler les définit lui-même et ignore les vôtres.',
    "the build's file names": 'les noms de fichiers du build',
    'Function options do not cross into a worker': 'Les options de type fonction ne passent pas dans un worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Avec `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` et `getWasmFunction` sont ignorées\u00a0: une fonction ne peut pas être envoyée à un worker, si bien que le worker journalise avec les préfixes par défaut. Passez `useWorker: false` quand vous en avez besoin.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Un addon Node-API (`-e node` sur une plateforme de bureau) prend trois options\u00a0:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Variables d’environnement. Une valeur passée ici remplace celle du processus\u202f; une valeur issue du build, jamais.',
    'Where the addon is.': 'Où se trouve l’addon.',
    'next to the loader, or in its platform package': 'à côté du loader, ou dans son paquet de plateforme',
    'The data folder. It cannot change once the addon has started.':
        'Le dossier de données. Il ne peut plus changer une fois l’addon démarré.',
    '`data/` next to the loader': '`data/` à côté du loader',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'Sur React Native, `initNative()` ne prend aucune option\u202f; l’option `env` du build s’applique.',
    'The module': 'Le module',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'La promesse se résout avec le module\u00a0: les classes, fonctions, enums et constantes exposées (les mêmes valeurs que reçoivent les imports nommés), plus ces utilitaires\u00a0:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Renvoie un `std::vector` exposé sous forme de tableau. Dans tous les environnements.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Renvoie un tableau sous forme de vecteur exposé\u202f; prend la classe ou son nom. Dans tous les environnements.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Le système de fichiers virtuel d’Emscripten, en mémoire dans les environnements edge. Builds wasm uniquement\u00a0: navigateur, Node.js et edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Un fichier sous forme de tableau `Uint8Array`\u202f; une liste récursive `[{ path, size }]`. Builds wasm navigateur et Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Montages OPFS et en mémoire, et fichiers choisis dans la page\u202f; voir [Fichiers](/guide/filesystem/). Navigateur uniquement.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Là où le C++ prend un `std::vector`, un simple tableau est converti à chaque appel en mode worker. Ailleurs, il n’est converti que pour les fonctions et les constructeurs\u00a0: passez donc `toVector(...)` à une méthode.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un module qui expose un pointeur exporte aussi les utilitaires de pointeurs (`cstring`, `allocBuffer`, `readBuffer` et les autres)\u202f; voir [C++](/guide/bindings/#pointers). Chaque module de fichier d’en-tête exporte aussi `AllSymbols`, le module démarré lui-même\u202f; l’importer expose toutes les fonctions de ce fichier d’en-tête.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Une exception C++ levée par un appel arrive en JavaScript sous forme d’objet `Error`\u202f; voir [Exceptions](/guide/bindings/#exceptions).',
    'Worker mode': 'Mode worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'Dans un navigateur, le module s’exécute dans un Web Worker, sauf si vous passez `useWorker: false`. Chaque appel, chaque `new` et chaque valeur que vous lisez, constantes et champs compris, renvoie alors une promesse\u00a0:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Un appel renvoie',
    'the value': 'la valeur',
    'a promise of it': 'une promesse de la valeur',
    '`new X(...)` returns': '`new X(...)` renvoie',
    'the instance': 'l’instance',
    'a promise: write `await new X(...)`': 'une promesse\u00a0: écrivez `await new X(...)`',
    'A returned `std::vector`': 'Un `std::vector` renvoyé',
    'a vector object': 'un objet vecteur',
    'a plain array': 'un simple tableau',
    'A JavaScript function passed to C++': 'Une fonction JavaScript passée au C++',
    works: 'fonctionne',
    'cannot cross into the worker': 'ne peut pas passer dans le worker',
    'Function options of `initNative`': 'Options de type fonction passées à `initNative`',
    apply: 's’appliquent',
    ignored: 'ignorées',
    'A path under `/opfs`': 'Un chemin sous `/opfs`',
    throws: 'lève une exception',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'fonctionne tant que l’option `fs.opfs` est activée et que le navigateur prend en charge OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Définissez `dts: 'promise'` dans `crossbind.config.js` pour que les types générés renvoient eux aussi des promesses.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` arrête le worker, et les appels auxquels il n’a pas répondu sont rejetés avec une erreur `AbortError`\u00a0: c’est ainsi qu’une page arrête un appel encore en cours. Le prochain appel à `initNative()` en démarre un nouveau.',
    'Logging and environment': 'Journalisation et environnement',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Par défaut, les lignes de stdout vont vers `console.debug` et celles de stderr vers `console.error`, avec les préfixes `wasm stdout:` et `wasm stderr:`. Pour les envoyer à votre propre système de journalisation, gardez le module sur le thread de la page\u00a0:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Les valeurs de l’option `env` passées à l’exécution sont des chaînes, fusionnées par-dessus la clé `env` que le build déclare dans `targetSpecs` ([Fichiers de données](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` dans une valeur devient le dossier de données\u00a0: `/crossbind` dans le navigateur et dans les environnements edge, `data/` à côté du loader dans Node.js.',
    'Object lifetime': 'Durée de vie des objets',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Un objet C++ est libéré quand le ramasse-miettes récupère son handle, à un moment que vous ne maîtrisez pas. C’est le cas dans le navigateur, dans Node.js et dans React Native 0.88 ou version ultérieure. `.delete()` le libère immédiatement\u00a0: appelez cette méthode quand un objet détient un fichier, un socket ou beaucoup de mémoire, et sur les objets créés dans une boucle. Sur React Native avant 0.88, `.delete()` est le seul moyen.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Ce qu’une bibliothèque renvoie par un pointeur brut, objet ou mémoire, lui appartient toujours\u00a0: libérez-le avec la fonction propre à la bibliothèque.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Dans les builds wasm navigateur et Node.js, `initNative.terminate()` abandonne le module (et arrête le worker en mode worker), si bien que le prochain appel à `initNative()` en démarre un nouveau. Un addon Node-API ne peut pas être déchargé\u00a0: l’appel suivant se résout avec le même module, son état natif intact.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind écrit les déclarations de chaque import natif sous `.crossbind/types/`, `.crossbind/rust-crates/types/` et `.crossbind/conan/types/`. Installez la configuration partagée et étendez-la une fois (TypeScript 5.5 ou version ultérieure)\u00a0:',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "À partir d’un fichier d’en-tête C++, les classes reçoivent des constructeurs, des champs et des méthodes typés\u202f; les autres noms sont typés `any`, et `initNative` renvoie `Promise<unknown>`. En mode worker, définissez `dts: 'promise'` pour que chaque type de retour généré soit une `Promise`. Les constructeurs restent typés comme synchrones, car TypeScript n’a pas de constructeur asynchrone\u00a0: écrivez tout de même `await new X()`.",
    'Common pitfalls': 'Pièges courants',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` dans `crossbind.config.js` n’a aucun effet\u00a0: les options d’exécution se passent à `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` dans un navigateur signifie en général un `new X()` dont la promesse n’a jamais été attendue.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (ou `crossbind: GDALVersionInfo is not bound in the native module` dans un worker)\u00a0: une fonction du fichier d’en-tête d’une dépendance que vous n’atteignez que par le module demande elle aussi un import nommé\u202f; voir [Ce qu’expose le fichier d’en-tête d’une bibliothèque](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Monter `/opfs/...` depuis le thread de la page lève une exception, tout comme n’importe quel chemin `/opfs` tant que l’option `fs.opfs` est désactivée.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` fonctionne avec le serveur de développement mais échoue en production quand le serveur n’envoie pas les en-têtes COOP/COEP\u202f; voir [Threads et workers](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Les environnements edge n’ont pas de Web Workers\u00a0: ni `useWorker`, ni OPFS, ni `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Référence complète\u00a0: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) et [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
