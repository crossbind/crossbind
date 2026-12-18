// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in French, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migration depuis cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Ce qui a changé entre cpp.js 1.0.4 et crossbind 2.0\u00a0: noms, paquets, configuration, CLI et API d’exécution, avec les étapes pour migrer un projet.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind, c’est cpp.js sous un nouveau nom, avec le même modèle d’import par fichier d’en-tête. Suivez les étapes dans l’ordre\u202f; la plupart des projets n’ont besoin que des cinq premières. La [documentation de cpp.js 1.x](https://v1.crossbind.dev) reste en ligne.',
    'What was renamed': 'Ce qui a été renommé',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, la CLI et le cœur',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, les sept plugins',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` du paquet `crossbind`, un seul plugin pour tous les bundlers ([étape 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, toutes les plateformes dans un seul paquet',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, découpé par plateforme\u00a0: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, pour la création de paquets uniquement',
    '`.cppjs/` cache directory': 'dossier de cache `.cppjs/`',
    '`~/.cppjs.json` system config': 'configuration système `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'marqueur `_CPPJS_DATA_PATH_` dans `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'identifiants de bundle et de framework iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'image Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` et `ghcr.io/crossbind/android`, épinglées par leur digest dans la CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, sortie en janvier 2025, a été la dernière version 1.x. La version actuelle est crossbind {release}, sur le tag npm `{tag}`\u202f; les [notes de version](/changelog/) couvrent les deux séries de versions.',
    'Coming from a cpp.js 2.0 beta?': 'Vous venez d’une bêta 2.0 de cpp.js\u202f?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Les bêtas 2.0 publiées sous le nom cpp.js avaient déjà la configuration, la CLI et l’API d’exécution décrites ici\u202f; seuls les renommages du tableau vous concernent\u00a0: noms des paquets, nom du fichier de configuration, nom de la CLI et identifiants natifs. La dernière documentation de cpp.js reste en ligne sur [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Prérequis',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind demande **Node.js 24.20 ou version ultérieure**\u202f; cpp.js demandait la version 18. Docker, CMake 3.28+ pour le mobile, et Xcode avec CocoaPods pour iOS ne changent pas. Jusqu’à la première version stable, les paquets crossbind sont publiés sous le tag npm `{tag}`\u00a0: les commandes d’installation comportent donc `{suffix}`.',
    '2. Replace the packages': '2. Remplacer les paquets',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Un paquet 1.x portait ensemble les binaires web, Android et iOS. Une bibliothèque 2.x est découpée par plateforme\u00a0: `-wasm` pour le navigateur, Node.js et l’edge, `-android` et `-ios` pour les apps et React Native, `-wasi` pour WASI. `crossbind add` installe le métapaquet, `@crossbind/extension-gdal`, avec la variante de chaque plateforme que vous compilez.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Les onze bibliothèques de la 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP et zlib) sont publiées, et de nouvelles s’y ajoutent\u202f; [Bibliothèques](/extensions/#libraries) les liste toutes.',
    '3. Rename and update the config': '3. Renommer et mettre à jour la configuration',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Renommez `cppjs.config.js` en `crossbind.config.js`. Déplacez les paramètres du projet au niveau supérieur et listez les extensions qu’utilise le projet.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Les bibliothèques deviennent des extensions.** `dependencies: [proj]` devient `extensions: [proj()]`, importée depuis `@crossbind/extension-proj`\u202f; `crossbind add @crossbind/extension-proj` l’installe avec ses paquets pour les plateformes que vous compilez.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Les paramètres par plateforme changent de place.** Sélectionnez les plateformes et les sorties dans le projet. Écrivez les données, l’environnement et les flags sous forme de fonctions quand ils varient selon la cible.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Pour les paramètres disponibles dans le nouveau format, voir [Configuration](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Remplacer le plugin de bundler',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack et Rspack prennent le même `crossbind()` à la place du plugin cpp.js\u202f; Webpack et Rspack se passent aussi des lignes `getRule()` et `getDevServerConfig()` du plugin, puisque `crossbind()` ajoute les deux. La configuration de Metro se place dans `crossbind(...)`, et une app React Native installe `@crossbind/extension-react-native` et `@crossbind/extension-react-native-ios` à la place de `@cpp.js/plugin-react-native`. Voir [Plugins de bundler](/reference/extension-options/tools/) et [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Mettre à jour le JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Les imports de fichiers d’en-tête gardent leurs chemins, avec les nouveaux noms de paquets pour les bibliothèques, comme `@crossbind/extension-gdal/gdal.h`. `initNative()` prend des options, ce que ne faisait pas `initCppJs()`\u00a0: mode worker, stockage persistant, variables d’environnement ([API d’exécution](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Les utilitaires du module renvoyé gardent leurs noms\u00a0: `toArray`, `toVector`, `getFileBytes`, `getFileList` et `autoMountFiles`. Deux choses ont changé\u00a0:',
    '`generateVirtualPath()` is now `getRandomPath()`.':
        '`generateVirtualPath()` s’appelle désormais `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Les fichiers du navigateur ne vivent plus sous `/virtual/`. Ils sont montés sous `/memfs/<app>/`, ou sous `/opfs/<app>/` avec le stockage persistant ([Fichiers](/guide/files/)). `autoMountFiles` renvoie les nouveaux chemins\u00a0: le code qui n’utilise que ce qu’elle renvoie continue de fonctionner, contrairement aux chemins `/virtual/...` codés en dur.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM`, des versions bêta 2.0 précédentes, s’appelle désormais `process.env.CROSSBIND_PLATFORM` ([Page et appareil](/reference/app/page/#the-device))\u00a0: le build ne remplace que le nouveau nom.',
    '6. CLI and output names': '6. CLI et noms de sortie',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Exécutez `crossbind build`. Utilisez `-p` pour les plateformes, `-a` pour les architectures, `-t` pour le threading (`st` ou `mt`), `-o` pour les sorties et `-b` pour le type de build. Par exemple, `crossbind build -p wasm -o node -t st` compile le module Node monothread.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Exécutez `crossbind config` pour consulter les paramètres, `crossbind config set NAME value` pour en modifier un ou `crossbind config delete NAME` pour le supprimer.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Avec `CROSSBIND_RUNNER=docker-exec crossbind build`, le conteneur démarre automatiquement. `crossbind docker-exec delete` supprime les conteneurs de l’espace de travail et interrompt les builds qui les utilisent encore.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Les versions précédentes pouvaient enregistrer un runner par défaut quand vous modifiiez un autre paramètre. crossbind lit `DOCKER_RUN`, `DOCKER_EXEC` et `LOCAL` dans `~/.crossbind/config.json` comme `docker`, `docker-exec` et `local` sans réécrire le fichier. Pour enregistrer le nouveau nom, exécutez par exemple `crossbind config set RUNNER docker`. Pour `REMOTE`, choisissez `remote` pour votre propre serveur ou `cloud` pour crossbind cloud. `CROSSBIND_RUNNER` a priorité sur le fichier et exige les nouveaux noms.',
    'New in 2.x.': 'Nouveautés de la 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`\u00a0: la cible fait partie du nom de fichier.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, par exemple `wasm-wasm32-mt-release` ou `android-arm64-v8a-mt-release`. Seule une bibliothèque écrit ce dossier\u00a0: une app garde sa propre archive dans `.crossbind/prebuilt/`, et un `dist/prebuilt/` qu’une version précédente a laissé dans une app ne sert plus, supprimez-le donc.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Un script ou un Cloudflare Worker qui importe le module compilé par son nom de fichier doit utiliser le nouveau chemin\u202f; [Node.js](/guide/node/) et [Edge](/guide/edge/) montrent les noms actuels.',
    '7. Rebuild native apps': '7. Recompiler les apps natives',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Les frameworks iOS sont identifiés par `dev.crossbind.<name>` et non plus par `org.js.cpp.<name>`. Dans un projet React Native, relancez `pod install` et recompilez les deux plateformes\u202f; côté JavaScript, rien n’est nécessaire au-delà de l’étape 5.',
    'What you gain, optional': 'Ce que vous gagnez, en option',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/)\u00a0: imports `.rs`, `cargo({ … })` et paquets `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Exécutables](/guide/executables/)\u00a0: les builds `platform: 'wasi'` et les outils en ligne de commande `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Threads et workers](/guide/threads/)\u00a0: `threading: 'mt'` et le mode worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Fichiers](/guide/files/)\u00a0: stockage OPFS persistant dans le navigateur.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Types TypeScript générés via `dts`, voir [Configuration](/reference/config/crossbind-config/).',
    Checklist: 'Liste de contrôle',
    'Node.js 24.20 or newer.': 'Node.js 24.20 ou version ultérieure.',
    'Packages swapped; one library variant per platform.':
        'Paquets remplacés\u202f; une variante de bibliothèque par plateforme.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        'Fichier renommé en `crossbind.config.js`, imports de dépendances et paramètres de cible mis à jour.',
    'Bundler plugin import renamed.': 'Import du plugin de bundler renommé.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` remplacé par `initNative`\u202f; plus aucun chemin `/virtual/` codé en dur.',
    'Build scripts use the new CLI flags and output names.':
        'Les scripts de build utilisent les nouveaux flags de la CLI et les nouveaux noms de sortie.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Mobile\u00a0: pods réinstallés, les deux apps recompilées.',
    Versions: 'Versions',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, sortie en janvier 2025, a été la dernière version 1.x. La version actuelle est crossbind {release}\u202f; les [notes de version](/changelog/) couvrent les deux séries de versions.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind demande **Node.js 24.20 ou version ultérieure**\u202f; cpp.js demandait la version 18. Docker, CMake 3.28+ pour le mobile, et Xcode avec CocoaPods pour iOS ne changent pas.',
};
