// The guide's "Performance and size" page (src/guide/pages/performance.js) in French, keyed by its English.
export default {
    'Performance and size': 'Performances et taille',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Ce que contient un binaire crossbind, les valeurs par défaut du build, les flags modifiables sans risque et comment mesurer la vitesse.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Chaque build ne lie que ce qu’atteignent vos imports et compile avec les flags de production. La plupart des apps n’ont besoin d’aucun des réglages ci-dessous, et le code natif n’est plus rapide que là où une mesure le montre.',
    'What ends up in the binary': 'Ce qui se retrouve dans le binaire',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Les bibliothèques sont liées statiquement\u00a0: seules les parties qu’atteignent vos bindings sont livrées. Les builds de production compilent avec `-O3`\u202f; les serveurs de développement servent des builds de débogage, alors mesurez la taille et la vitesse sur un build de production.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Les bindings déterminent ce qui est atteignable. Du fichier d’en-tête d’une dépendance, seul ce que vous importez est exposé ([C++](/guide/cpp/#imports)), et le code de bibliothèque qu’aucun de vos imports n’atteint reste à l’écart\u00a0:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` et un simple `import 'x.h'` exposent tout le fichier d’en-tête. Sur les démos de bibliothèques de ce site (2.0.0-beta.63), n’exposer que les fonctions importées a réduit le wasm de 47\u00a0% pour GEOS, 40\u00a0% pour OpenSSL, 11\u00a0% pour zlib et 4\u00a0% pour GDAL.",
    'Android ships libraries whole': 'Android livre les bibliothèques entières',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind compile les bibliothèques Android en bibliothèques partagées (`.so`), qui conservent tout ce qu’elles exportent\u00a0: sur Android, importer moins de fonctions allège les bindings, pas les bibliothèques.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Deux autres éléments s’ajoutent à ce qui est livré\u00a0: les [fichiers de données](/guide/data-files/) que vous déclarez, et `export.wholeArchive: true`, qui lie chaque archive en entier (pour les bibliothèques dont les membres s’enregistrent eux-mêmes depuis des initialiseurs statiques).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Une [app](/guide/apps/) n’embarque aucun moteur de navigateur. L’app d’exemple pèse 6,7\u00a0MB sur un Mac arm64, 1,8\u00a0MB compressée en zip, dont 6\u00a0MB pour Hermes, le moteur JavaScript dans lequel s’exécutent les bindings\u202f; elle affiche son premier résultat natif 0,34\u00a0s après le lancement sur un Mac à puce de la série M. Son exécutable Windows pèse 4,6\u00a0MB sur x64, son app iOS 4,7\u00a0MB, et son APK Android de production 14,8\u00a0MB avec les deux ABI, dont Google Play ne livre qu’une. Omettre toutes les extensions par défaut d’une app simple a fait gagner 0,22\u00a0MB sur 12,82\u00a0MB sous macOS et 0,23\u00a0MB sur 5,20\u00a0MB sous Linux.',
    'Speed: measure, do not assume': 'Vitesse\u00a0: mesurez, ne présumez pas',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Le code natif n’est pas automatiquement plus rapide que JavaScript. Chaque appel convertit ses arguments et ses résultats, et pour une petite fonction, cela peut coûter plus cher que le travail lui-même. Le coût d’un appel dépend de ce qui traverse la frontière. Mesures effectuées dans Node.js sur un Mac à puce de la série M\u00a0:',
    Call: 'Appel',
    wasm: 'wasm',
    'Node-API addon': 'Addon Node-API',
    'returns a short `std::string`': 'renvoie une `std::string` courte',
    'about 160 ns': 'environ 160\u00a0ns',
    'about 70 ns': 'environ 70\u00a0ns',
    'takes a short `std::string`': 'prend une `std::string` courte',
    'about 155 ns': 'environ 155\u00a0ns',
    'about 85 ns': 'environ 85\u00a0ns',
    'takes a `const char*`': 'prend un `const char*`',
    'about 0.33 µs': 'environ 0,33\u00a0µs',
    'about 1.2 µs': 'environ 1,2\u00a0µs',
    'calls back into JavaScript': 'rappelle JavaScript',
    'about 0.5 µs': 'environ 0,5\u00a0µs',
    'about 2.1 µs': 'environ 2,1\u00a0µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Sur des calculs intensifs, l’avantage est allé tantôt au code natif, tantôt à JavaScript. Avant de déplacer du travail vers le code natif\u00a0:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Mesurez la charge de travail réelle** face au JavaScript que vous livreriez sinon, avec des entrées représentatives, sur un build de production.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Gardez les boucles côté natif.** Un appel qui exécute tout un pipeline franchit la frontière une seule fois\u202f; un appel par élément la franchit à chaque fois.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Comptez le passage par le worker.** Dans un navigateur, `useWorker` est activé par défaut\u00a0: chaque appel est donc aussi un aller-retour de messages avec le worker du module ([API d’exécution](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Profilez avec les outils du navigateur\u00a0:** l’onglet «\u00a0Performance\u00a0» pour le temps passé dans JavaScript et wasm, l’onglet «\u00a0Memory\u00a0» pour le tas, et Lighthouse pour le téléchargement, qui compte dans les métriques de chargement de la page.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Pour voir où passe le temps, l’onglet «\u00a0Performance\u00a0» du navigateur répartit une exécution entre JavaScript et wasm, et son onglet «\u00a0Memory\u00a0» montre comment le tas alloue. Lighthouse compte le téléchargement du wasm dans les premiers rendus de la page.',
    'The defaults': 'Les valeurs par défaut',
    'Every wasm build gets these. If the app works, leave them.':
        'Chaque build wasm les reçoit. Si l’app fonctionne, n’y touchez pas.',
    'An `-O` flag of your own comes later and replaces it.':
        'Un flag `-O` que vous ajoutez vient après et le remplace.',
    '`-O3` in release builds, none in debug': '`-O3` dans les builds de production, aucun en débogage',
    'On in every wasm build.': 'Activé dans chaque build wasm.',
    'A C++ throw reaches JavaScript as an `Error`.':
        'Une exception C++ arrive en JavaScript sous forme d’objet `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Commence à la taille initiale d’Emscripten et grandit à la demande.',
    'A fixed size with no guard page.': 'Une taille fixe, sans page de garde.',
    '64 KB, or 1 MB when the link includes Rust': '64\u00a0KB, ou 1\u00a0MB quand l’édition de liens inclut du Rust',
    'At most two pthread workers; asking for more aborts.':
        'Au plus deux workers pthread\u202f; en demander davantage arrête le programme.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, un pool de `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Augmentez cette valeur en cas de `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS et les fichiers de données en dépendent.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` dans chaque build, `WASMFS` dans les builds navigateur et Node.js',
    'The module runs under a strict Content Security Policy.':
        'Le module fonctionne sous une Content Security Policy stricte.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Les chaînes qui franchissent la frontière en ont besoin dans Firefox et WebKit.',
    'Safe overrides': 'Remplacements sans risque',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Les flags Emscripten se placent dans `binary.emccFlags` d’une entrée `targetSpecs`. Filtrez l’entrée par `platform`, `arch`, `runtime`, `buildType` ou `runtimeEnv` pour qu’un flag n’atteigne que les builds qui en ont besoin.',
    'Flags worth changing, and when:': 'Les flags qu’il vaut la peine de changer, et quand\u00a0:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Le démarrage alloue beaucoup, par exemple pour un modèle ou un gros jeu de données, et vous constatez des pauses pendant que le tas grandit.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Le C++ utilise de grands tableaux locaux ou une récursion profonde. Un dépassement de pile passe inaperçu dans un build de production\u00a0: plus tard, des appels sans rapport échouent avec `unreachable` ou `memory access out of bounds`. Ajoutez `-sSTACK_OVERFLOW_CHECK=2` pour trouver la fonction.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Un build `mt` tire un gain mesurable de plus de deux threads. Le mode strict 1 émet un avertissement et agrandit le pool au lieu d’arrêter le programme.',
    'A run fails with `Cannot enlarge function table`.': 'Une exécution échoue avec `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Un tas wasm32 ne peut pas dépasser 4\u00a0GB. Pour plus, compilez en `wasm64`\u00a0: `crossbind build -a wasm64` (un build ordinaire l’ignore), ou `target: { arch: 'wasm64' }` avec un plugin de bundler. Tous les flags que définit crossbind se trouvent dans [Points de remplacement](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Ce qu’il vaut mieux laisser tel quel',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` ou `-Oz` pour un fichier plus petit\u00a0: un flag `-O` dans `emccFlags` vient après le `-O3` par défaut et le remplace, en sacrifiant la vitesse à la taille. Mesurez les deux sur votre propre binaire avant de garder ce flag\u00a0: sur la démo GDAL, `-Oz` a réduit le wasm de 1,5\u00a0% et ce qu’envoie brotli de 0,1\u00a0%, car les bibliothèques arrivent compilées et le flag n’atteint que l’édition de liens.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Désactiver `ALLOW_MEMORY_GROWTH` pour une allocation prévisible\u00a0: la première allocation au-delà du tas initial échoue alors faute de mémoire au lieu de l’agrandir.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Un pool de 32 pthreads pour le parallélisme\u00a0: chaque pthread est un Web Worker avec son propre démarrage, son environnement d’exécution et sa pile (seul le tas est partagé), alors n’agrandissez le pool que tant qu’une mesure montre que le travail en profite.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Les flags qui contrarient les valeurs par défaut\u00a0: le loader, `m.FS`, OPFS et les fichiers de données dépendent de `MODULARIZE`, `WASMFS` et `FORCE_FILESYSTEM`\u202f; les pages à CSP stricte, de `DYNAMIC_EXECUTION=0`\u202f; et les erreurs C++ en JavaScript, de `-fwasm-exceptions` (la bibliothèque standard lève des exceptions même quand votre propre code n’en lève pas).',
    Apps: 'Apps',
};
