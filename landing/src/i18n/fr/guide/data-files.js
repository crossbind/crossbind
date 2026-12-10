// The guide's "Data files" page (src/guide/pages/data-files.js) in French, keyed by its English.
export default {
    'Data files': 'Fichiers de données',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Fournissez les fichiers de données dont une bibliothèque native a besoin, et indiquez-lui où les trouver sur chaque plateforme.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Beaucoup de bibliothèques C++ ont besoin de fichiers de données\u00a0: PROJ de sa base de données de coordonnées, GDAL de ses tables de formats, OpenSSL d’un bundle d’autorités de certification. Déclarez-les une fois dans `targetSpecs`, et ils sont copiés au bon endroit sur chaque plateforme, avec les variables d’environnement correspondantes.',
    'The shape': 'La structure',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'Dans une entrée `targetSpecs` ([comment une entrée s’applique à une cible](/reference/config/crossbind-config/#target-specs)), `specs.data` copie des fichiers et `specs.env` définit des variables d’environnement dans le module en cours d’exécution\u00a0:',
    'How data paths resolve': 'Comment se résolvent les chemins de données',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'Dans `data`, la **clé** indique où se trouvent les fichiers dans le build (`share/proj`), et la **valeur** où ils arrivent sur la plateforme cible.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Une valeur qui commence par `/` est un chemin absolu dans le système de fichiers virtuel du module, comme `/usr/share/proj` dans l’entrée du navigateur.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Une valeur sans barre oblique initiale est relative au dossier de données de la plateforme, que désigne `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'C’est pourquoi l’entrée du navigateur diffère\u00a0: dans le navigateur, tout vit dans le système de fichiers virtuel, alors que Node.js et les apps mobiles ont un vrai dossier de données sur le disque.',
    'Environment variables': 'Variables d’environnement',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'Les valeurs de `specs.env` parviennent au module en cours d’exécution, où `_CROSSBIND_DATA_PATH_` est remplacé par le dossier de données. Une valeur peut aussi être une fonction de `(state, target)` qui renvoie une chaîne, pour un chemin connu seulement au moment du build.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` accepte aussi `env`, pour les valeurs inconnues au moment du build ([API d’exécution](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Fichiers de données fournis par un paquet',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Un paquet précompilé déclare ses propres données\u00a0: installer `@crossbind/extension-proj` apporte donc la base de données de coordonnées et son réglage `PROJ_LIB`. N’écrivez `targetSpecs` que pour vos propres données, ou pour changer l’emplacement des données d’une dépendance.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Une commande WASI que vous écrivez reçoit un dossier `data/` à côté d’elle\u00a0: passez vous-même `--dir` et `--env` à `wasmtime run` ([Exécutables](/guide/executables/#wasi)). Les outils en ligne de commande précompilés règlent les deux pour vous.',
    'What else targetSpecs carries': 'Ce que targetSpecs contient d’autre',
    'The same entries hold the build settings of each target:':
        'Les mêmes entrées contiennent les réglages de build de chaque cible\u00a0:',
    Key: 'Clé',
    Effect: 'Effet',
    'extra compiler flags for the sources crossbind compiles itself':
        'flags du compilateur supplémentaires pour les sources que crossbind compile lui-même',
    'extra flags for the emscripten link (wasm only)':
        'flags supplémentaires pour l’édition de liens d’emscripten (wasm uniquement)',
    'extra flags for the wasi command link': 'flags supplémentaires pour l’édition de liens de la commande wasi',
    'environment variables for the build and the running module':
        'variables d’environnement pour le build et le module en cours d’exécution',
    'data files to ship, as described above': 'fichiers de données à fournir, comme décrit plus haut',
    'drop a specific `.a` from the link line': 'retirer un `.a` précis de la ligne d’édition de liens',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Pour en savoir plus\u00a0: [Configuration](/reference/config/crossbind-config/#target-specs).',
};
