// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in French, keyed by its English.
export default {
    'Customizing a build': 'Personnaliser un build',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Modifiez ce que compile crossbind\u00a0: un réglage par cible, une dépendance compilée à votre façon ou la recette propre à une bibliothèque, en commençant par le moins invasif.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind choisit une valeur par défaut pour chaque flag de build, variable d’environnement, chemin et toolchain. Quand l’une ne convient pas, changez le moins possible\u00a0: une entrée `targetSpecs` avant un remplacement de dépendance, et un remplacement avant une recette à vous.',
    'Start with the least invasive': 'Commencer par le moins invasif',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Chaque remplacement fait différer le build du comportement par défaut d’une façon qui passe facilement inaperçue\u00a0: un hook de `crossbind.build.js` qui fait ce que pourrait faire `targetSpecs[].specs.binary.emccFlags` rend le projet plus difficile à maintenir et à comprendre. Par ordre de préférence\u00a0:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Aucun remplacement\u00a0: reformulez la contrainte sous forme de [filtre de cibles](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, pour une modification déclarative par cible, y compris les variables d’environnement du module en cours d’exécution ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Les hooks de `crossbind.build.js`, qu’on écrit pour une bibliothèque afin de récupérer ses sources et de lancer son build ([ci-dessous](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, pour les valeurs par défaut de cette machine.',
    'You want to': 'Vous voulez',
    Use: 'Utilisation',
    'Change something for every build': 'Modifier quelque chose pour tous les builds',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Probablement rien\u00a0: une entrée `targetSpecs` avec un filtre précis',
    'Change something for one platform, runtime or build type':
        'Modifier quelque chose pour une plateforme, un runtime ou un type de build',
    'A `targetSpecs` entry with that filter': 'Une entrée `targetSpecs` avec ce filtre',
    'Pass an environment variable to the running module':
        'Passer une variable d’environnement au module en cours d’exécution',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, une fonction quand elle dépend de l’état',
    'Build a dependency another way, or leave it out': 'Compiler une dépendance autrement, ou l’omettre',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` ou `without` dans `crossbind.config.js` ([ci-dessous](#dependencies))',
    'Patch the source of a library you wrap': 'Corriger les sources d’une bibliothèque que vous enveloppez',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` ou `sourceReplaceList` dans son `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Définir l’équipe Xcode, ou choisir un runner autre que Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Chaque point de remplacement, avec ce qu’il modifie et un exemple\u00a0: [Points de remplacement](/reference/config/overrides/).',
    'Build a dependency your way': 'Compiler une dépendance à votre façon',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Une app qui a besoin d’une bibliothèque, comme `@crossbind/extension-zlib`, compilée autrement que sa version précompilée publiée (une autre version, d’autres flags de build, des sources corrigées, une feature absente de la version précompilée), ou bien omise ou remplacée, l’indique avec `overrides` et `without` dans son `crossbind.config.js`. crossbind recompile alors les bibliothèques nommées depuis les sources sur toutes les plateformes, wasm via les plugins de bundler, Android via le plugin Gradle de React Native et iOS via `pod install`, et les lie à la place des versions précompilées. Les deux ne sont lus que dans le projet en cours de build\u00a0: la configuration propre à une bibliothèque ne change rien pour l’app qui la lie.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Les features propres à une bibliothèque, comme `gdal({ features: { jpeg2000: true, curl: false } })`, ne demandent aucun remplacement\u00a0: son appel les demande, et une version précompilée compilée autrement se recompile depuis les sources, comme une bibliothèque avec un remplacement de recette ([Bibliothèques](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Clés de recette remplaçables\u00a0: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (ajout par défaut\u202f; `{ set: [...] }` pour remplacer), `getBuildParams` (chaîné\u00a0: reçoit d’abord la fonction de la recette de base, puis les arguments propres à la recette, qu’il doit transmettre à `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Recompilations ponctuelles sans fichier\u00a0: `CROSSBIND_REBUILD_DEPS=all` (ou une liste de noms séparés par des virgules) comme variable d’environnement, ou `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Dans le build propre à une bibliothèque, un remplacement ou un `without` qui modifie une dépendance est signalé à chaque build, et arrête le build que npm exécute avant la publication (`prepublishOnly`, `prepack`)\u00a0: les personnes qui utilisent la bibliothèque lieraient la dépendance comme le dit sa recette. L’ancien `crossbind.overrides.js` arrête le build, en indiquant où vont désormais ses entrées.',
    'How a rebuild works': 'Fonctionnement d’une recompilation',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Le build compile la dépendance depuis les sources dans `<app>/.crossbind/deps/<name>/` et écrit un marqueur `.crossbind-rebuild.json`, dont la clé est un hachage de son nom, de `nativeVersion`, de la version du paquet et du remplacement. Une nouvelle version du paquet de la dépendance la recompile, car sa recette peut compiler autrement la même version amont, comme le fait une recette qui ajoute un patch.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Chaque chargement de la configuration prend en compte un marqueur dont la clé correspond toujours, et les chemins de la dépendance basculent vers le `dist` recompilé. Cela vaut d’un processus à l’autre\u00a0: Android recompile pendant la configuration de Gradle, et l’étape de configuration de CMake prend en compte les nouveaux chemins.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Le plugin Android transmet à CMake une empreinte de l’ensemble recompilé (`-DCROSSBIND_DEPS_STAMP`)\u00a0: modifier les remplacements relance donc la configuration de CMake, sans dossier `.cxx` à nettoyer à la main.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Les recompilations se font cible par cible\u00a0: ajouter plus tard une plateforme ou une ABI ne compile que les cibles manquantes. Des builds simultanés de la même dépendance s’attendent les uns les autres grâce à un fichier de verrou (`<name>.lock`).',
    'Removing an override': 'Supprimer un remplacement',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Un remplacement qui modifie la recette, c’est-à-dire tout ce qui va au-delà de `rebuild: true`, change la clé du marqueur\u00a0: le supprimer revient donc aux artefacts précompilés au build suivant.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Un simple `{ rebuild: true }` a la clé d’une absence de remplacement, puisque sa sortie est la même\u00a0: ses artefacts restent donc utilisés après sa suppression. Pour revenir aux artefacts précompilés, supprimez le cache\u00a0:',
    'Sharp edges': 'Points délicats',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**La clé des fonctions de remplacement est leur texte source.** Une valeur qu’elles capturent depuis l’extérieur ne change pas la clé\u00a0: la modifier conserve donc l’ancien cache. Écrivez chaque valeur dans la fonction.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Une recompilation incomplète, comme celle qu’a laissée un build interrompu ou une recompilation sans `dist/prebuilt/CMakeLists.txt`, compte comme absente et se refait\u202f; un processus qui ne fait que la lire écrit une ligne dans le journal et se rabat sur les artefacts précompilés.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Une dépendance sans recette `crossbind.build`, qui ne publie pas de build depuis les sources, écrit `using prebuilt` dans le journal et n’est pas recompilée.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS prend en compte les remplacements à l’installation des pods\u00a0:** la commande de préparation du podspec lance la recompilation et embarque le xcframework. Après avoir modifié `overrides` ou `without`, relancez `pod install`, car un build Xcode seul conserve les artefacts précédents.',
    "A library's recipe": 'La recette d’une bibliothèque',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Le `crossbind.build.js` d’une bibliothèque indique comment récupérer et compiler le code amont qu’elle enveloppe\u202f; une app n’en écrit jamais. Dans les bibliothèques propres à crossbind, chaque variante de plateforme en a un, dans `extensions/<name>/<platform>/crossbind.build.js`, qui importe ou étend la recette commune de `extensions/<name>/base/build.mjs`. Le build fusionne ses exports dans `config.build` du `crossbind.config.js` situé à côté.',
    'You need to': 'Vous devez',
    'Download an upstream tarball': 'Télécharger une archive tar amont',
    'Pass CMake or configure flags': 'Passer des flags à CMake ou à configure',
    'Patch source files between the download and the build':
        'Corriger des fichiers sources entre le téléchargement et le build',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, ou `sourceReplaceList` par cible dans un build `configure`',
    'Backport an upstream fix the pinned release lacks': 'Rétroporter un correctif amont absent de la version épinglée',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Commencez par le hook le plus simple qui fonctionne\u00a0: la plupart des bibliothèques n’ont besoin que de `getURL`, `buildType` et `getBuildParams`. zlib, la plus petite\u00a0:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Un build autotools, comme celui d’OpenSSL, nomme son programme configure et passe des flags par plateforme\u00a0:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` corrige les sources extraites une seule fois, pour toutes les cibles. Un build `configure` peut aussi corriger la copie de chaque cible\u00a0: `sourceReplaceList(target, depPaths)` s’exécute après la copie des sources dans le répertoire de build de la cible, et ses `paths` sont relatifs à ce répertoire.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Chaque hook, avec ses arguments\u00a0: [crossbind.build.js](/reference/config/crossbind-build/), et les paramètres `state` et `target` qu’ils reçoivent\u00a0: [État du build et cibles](/reference/config/build-state/). Créer votre propre paquet de bibliothèque\u00a0: [Publication de paquets](/guide/publishing-a-library/).',
    'Anti-patterns': 'Mauvaises pratiques',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Remplacer le lanceur de build par `build: async (state)` là où `getBuildParams` suffirait\u00a0: vous réimplémentez ce que crossbind fait déjà. Remplacez d’abord les flags.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Les réglages d’un projet dans `~/.crossbind/config.json`\u00a0: ce fichier est propre à cette machine, et la CI ne l’a pas. Ils vont dans `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Des flags Emscripten à la fois dans `targetSpecs` et dans `getBuildParams`\u00a0: choisissez un seul endroit.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Modifier à la main les sources amont extraites au lieu d’utiliser `replaceList`\u00a0: un correctif `replaceList` survit aux changements de version, une modification à la main non.',
};
