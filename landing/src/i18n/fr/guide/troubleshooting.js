// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in French, keyed by its English.
export default {
    Troubleshooting: 'Dépannage',
    'The errors people actually hit, and the standard fix for each.':
        'Les erreurs que l’on rencontre vraiment, et la solution habituelle à chacune.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'La plupart des échecs ont une solution habituelle qui ne touche pas aux fichiers générés. Lisez l’erreur, trouvez sa couche (build, édition de liens, binding, exécution ou hébergement) et appliquez la plus petite correction que propose cette couche.',
    'Build errors': 'Erreurs de build',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Une dépendance n’est pas encore compilée. Compilez tout le graphe (`npm install && npm run build`), ou cette dépendance d’abord\u00a0: un build filtré sur un seul paquet ignore ses dépendances.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Une bibliothèque manquante.** Aucune bibliothèque de `extensions` ne fournit le symbole, ou son paquet pour cette plateforme n’est pas installé\u00a0: ajoutez-la avec `crossbind add`, avec `-p` pour une plateforme que le projet ne compile pas par défaut.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Un conflit de symboles.** Quand deux bibliothèques exportent le même nom, utilisez une entrée `edits` dans la recette pour renommer les symboles de l’une d’elles, ou changez les bibliothèques sélectionnées pour cette plateforme.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'La dépendance a été compilée, mais a produit un `.a` sous un autre nom que celui attendu. Vérifiez `export.libName` dans ce paquet et assurez-vous que le fichier existe sous son `dist/.../lib/`.',
    'CPU intrinsics that will not compile': 'Intrinsèques CPU qui ne compilent pas',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Le code amont qui utilise `__asm__`, `CPL_CPUID` ou `<immintrin.h>` n’a pas d’équivalent wasm. Encadrez-le par `#ifdef __wasm__` au moyen d’une entrée `edits`\u00a0:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Une édition de liens multithread a embarqué une archive Rust compilée sans les opérations atomiques, presque toujours un ancien binaire précompilé d’un paquet Rust. Recompilez la sortie wasm de ce paquet (après `rustup toolchain install nightly --component rust-src`), ou passez à une version dont le binaire précompilé `mt` les inclut.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds pendant le build',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten lui-même a manqué de mémoire pendant l’édition de liens. Augmentez-la avec `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (une bibliothèque autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Le build `configure` d’un paquet ne trouve pas le fichier d’en-tête ou la bibliothèque d’une dépendance. Listez la dépendance, et passez ses dossiers depuis `getBuildParams`, comme `--with-x=${depPaths.x.header}`. Vérifiez que la clé est le nom court de la dépendance\u00a0: avec une clé erronée, CMake et configure se rabattent sans un mot sur les fichiers d’en-tête du système.',
    'Code signing fails on a build utility (iOS)': 'La signature du code échoue sur un utilitaire de build (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Un projet amont compile et signe son propre outil, et il n’y a pas de certificat de développeur. Pour les cibles iOS, renvoyez `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` et `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` depuis le `getBuildParams` de la recette, comme le fait celle de libjpeg-turbo pour son outil de couverture SIMD.',
    'Binding errors': 'Erreurs de binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'La fonction est exposée, mais sa signature nomme un type que le bridge ne connaît pas, si bien que l’appel lève une exception. Les [règles de binding](/guide/cpp/#rules) donnent les détails\u00a0:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Une instanciation de template comme `Buffer<int>`\u00a0: enveloppez-la dans une classe ordinaire.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` ou `std::variant`\u00a0: renvoyez une structure, ou l’un des [vecteurs et maps](/guide/cpp/#containers) qui sont exposés.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Un vecteur d’une classe par valeur\u00a0: renvoyez `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Le nom est absent de l’objet ou du module\u00a0:',
    'A method of a second base class: a class binds with its first base only.':
        'Une méthode d’une deuxième classe de base\u00a0: une classe n’est exposée qu’avec sa première base.',
    'A template, or a method inherited from one.': 'Un template, ou une méthode héritée d’un template.',
    'A private member or an operator.': 'Un membre privé ou un opérateur.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Une fonction ou une classe déclarée seulement dans le `.cpp` ou dans un espace de noms anonyme\u00a0: l’API publique doit se trouver dans le fichier d’en-tête.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Une fonction du fichier d’en-tête d’une bibliothèque que l’app n’importe pas par son nom\u00a0: voir [ce qu’expose le fichier d’en-tête d’une bibliothèque](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Une surcharge répond par une erreur d’argument',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Les surcharges se distinguent par leur nombre d’arguments\u00a0: de deux surcharges au même nombre d’arguments, seule la première déclarée est exposée, et un appel destiné à l’autre lève une exception `TypeError` comme `int takes a number, got "…"`. Le build nomme chaque surcharge qu’il a laissée de côté\u00a0: donnez-lui un autre nom.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Deux enregistrements partagent un même nom en JavaScript. Chaque langage enregistre dans un seul espace de noms\u00a0: une `class Counter` C++ dans un fichier d’en-tête et une `pub struct Counter` Rust dans un import `.rs` entrent donc en collision, et la page s’arrête dès son démarrage. Renommez l’un des deux. L’autre enregistrement n’est souvent pas là où vous l’attendez\u00a0: cherchez le nom du message dans chaque fichier d’en-tête importé, chaque fichier `.rs` et chaque crate `cargo:`.',
    'SWIG fails to generate a binding': 'SWIG ne parvient pas à générer un binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Une erreur `%feature` ou `Unable to find …` signifie que l’interface générée ne correspond pas au fichier d’en-tête\u00a0: écrivez vous-même le fichier `.i`, comme le montre [Bindings personnalisés](/guide/custom-bindings/).',
    'Runtime errors': 'Erreurs d’exécution',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Un build multithread sur un serveur qui n’envoie pas les en-têtes d’isolation. Ajoutez COOP/COEP\u202f; voir [Threads et workers](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Un montage de `/opfs/...` sur le thread de la page. Utilisez `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS est désactivé\u00a0: c’est le cas par défaut dans les builds `st`, ou avec `fs: { opfs: false }`. Activez-le avec `fs: { opfs: true }`, ou écrivez sous `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'Le C++ avait besoin du réseau, d’un fichier sous `/opfs`, d’un minuteur ou d’une promesse là où il ne peut pas attendre\u00a0: dans une propriété, dans `m.FS` ou dans du C++ qu’un autre code C++ appelle par JavaScript. Déplacez ce travail dans une fonction ou une méthode que vous appelez avec `await`\u202f; voir [Du C++ qui attend](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Ils ont été écrits sous `/memfs/`, qui ne dure que le temps de la session. Écrivez-les sous `/opfs/<app>/` pour les conserver, dans un worker avec OPFS activé\u202f; voir [Fichiers](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Le tas wasm a atteint son plafond. Augmentez `-sINITIAL_MEMORY` ou `-sMAXIMUM_MEMORY`, ou traitez l’entrée en flux au lieu de la garder entière en mémoire. La mémoire grandit par défaut\u00a0: cette erreur signale donc en général une conception qui garde trop de données à la fois.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Une [règle de binding](/guide/cpp/#rules) n’est pas respectée, ou l’appel a eu lieu avant que la promesse renvoyée par `initNative()` soit résolue. Vérifiez d’abord les règles, puis l’ordre.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "En mode worker, la construction a renvoyé une promesse. Écrivez `const c = await new X(...)`, et définissez `dts: 'promise'`. Un module lié avec [`-sJSPI`](/reference/bindings/cpp/#jspi) a besoin du `await` partout.",
    'Calls hang forever with useWorker: true': 'Les appels ne se terminent jamais avec useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Soit le worker n’a jamais démarré (cherchez le script du worker dans l’onglet «\u00a0Network\u00a0»), soit le C++ qu’il exécute est bloqué dans une boucle (l’onglet «\u00a0Sources\u00a0» affiche le worker).',
    'Cross-cutting symptoms': 'Symptômes transversaux',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**La compilation en streaming échoue.** `wasm streaming compile failed` signifie soit que le serveur sert le `.wasm` en `application/octet-stream` plutôt qu’en `application/wasm`, soit que des builds `mt` et `st` ont été mélangés\u00a0: nettoyez et recompilez après un changement.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Le build réussit mais ne produit rien.** Vérifiez que `platforms` et `output` sélectionnent une cible compatible et que la ligne de commande la sélectionne aussi.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Le rechargement à chaud (hot reload) ignore une modification du C++.** Redémarrez le serveur de développement, puis vérifiez où pointe `nativeDir`\u00a0: les plugins surveillent exactement ces fichiers.',
    'When nothing above matches': 'Quand rien de ce qui précède ne correspond',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Vérifiez les [prérequis](/guide/quick-start/#prerequisites)\u00a0: la plupart des échecs de build étranges viennent d’un outil manquant.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Relancez la commande `crossbind` avec `DEBUG=1`\u00a0: un échec affiche alors son erreur complète, sa pile d’appels et sa chaîne de causes, où figure en général l’étape en échec.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Réduisez le problème à un cas minimal reproductible\u00a0: un projet neuf avec seulement la dépendance en échec.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Cherchez le texte de l’erreur dans le code source – les messages d’erreur sont assez uniques pour retrouver l’endroit où ils sont levés.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Ouvrez une issue quand l’erreur vient de la toolchain elle-même plutôt que de votre configuration ou de la bibliothèque amont.',
};
