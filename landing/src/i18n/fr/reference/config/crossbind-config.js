// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in French, keyed by its English.
export default {
    Configuration: 'Configuration',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Définissez les valeurs par défaut du build dans crossbind.config.js ou crossbind.config.mjs à la racine du projet.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Définissez les valeurs par défaut du build dans `crossbind.config.js` ou `crossbind.config.mjs` à la racine du projet. Le fichier exporte un objet. Les options d’exécution relèvent d’[initNative](/reference/js/init-native/).',
    'A browser project': 'Un projet pour navigateur',
    'Project and extensions': 'Projet et extensions',
    'Base name for files. Defaults to the package name without its scope.':
        'Nom de base des fichiers. Par défaut, le nom du paquet sans sa portée.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Un tableau de descripteurs d’extension ou une fonction de `{ platform }` qui en renvoie un. Importez le paquet et appelez son export par défaut avec ses options.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Noms des extensions à écarter, par exemple `['deb', 'zip']`. Un paquet requis peut rendre cette sélection invalide.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Modifiez les [paramètres d’une bibliothèque](/reference/config/overrides/) par nom d’extension.',
    Directories: 'Répertoires',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Un dossier ou une liste de dossiers contenant les sources natives. Les chemins sont relatifs au projet.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Dossier des fichiers terminés. Par défaut\u00a0: `dist`. Utilisez `release` pour une app dont l’outil web écrit dans `dist`. Les deux répertoires doivent être distincts, y compris à travers des liens symboliques.',
    'C++ sources': 'Sources C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Donnez à l’[extension C++](/reference/extension-options/cpp/) les répertoires supplémentaires, par exemple `cpp({ headerDir: ['include'] })`.",
    Targets: 'Cibles',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Un nom ou une liste. Les choix intégrés comprennent `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` et `wasi-http`. Les extensions peuvent ajouter des sorties comme `app` et `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Liste de plateformes. Utilisez `host` pour cette machine ou choisissez `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` ou `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Une architecture, un tableau ou une fonction qui sélectionne les architectures. Une app macOS combine arm64 et x64 par défaut.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Sélectionnez `st` ou `mt`, ou un tableau, pour les sorties qui offrent le choix.',
    'Settings that vary by target': 'Paramètres qui varient selon la cible',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Les paramètres suivants acceptent aussi des fonctions de la cible. Renvoyer `null` ou `undefined` laisse le paramètre à sa valeur par défaut pour cette cible. Donnez à un paramètre littéral une valeur du type déclaré.',
    'List of compiler arguments for project sources.': 'Liste d’arguments du compilateur pour les sources du projet.',
    'List of linker arguments.': 'Liste d’arguments de l’éditeur de liens.',
    'Map environment names to string values.': 'Associe des valeurs de chaîne à des noms d’environnement.',
    'Map data files to their destinations in the build.':
        'Associe les fichiers de données à leurs destinations dans le build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Noms ou préfixes terminés par `*` à transmettre aux programmes WASI. Seul le projet de l’application peut ouvrir toutes les variables avec `['*']`.",
    'Apps and stores': 'Apps et stores',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Choisissez un outil par son nom quand plusieurs ont des fichiers de configuration. Pour un build personnalisé, donnez un tableau de commande comme `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Liste des noms de stores utilisés par défaut par les commandes d’envoi, de publication et de store.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'L’extension de sortie déclare ce qu’elle produit. Définissez l’identité et les options d’affichage de l’app sur [app()](/reference/app/window/). Définissez l’archive et les détails de recette d’une bibliothèque sur [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Déclarations de types',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Utilisez `sync` ou `promise` comme style des déclarations générées. Avec `-sJSPI` dans `linkFlags`, c’est `promise` d’office.',
    'License metadata': 'Métadonnées de licence',
    'Tag identifying the source revision in the license information.':
        'Tag qui identifie la révision des sources dans les informations de licence.',
    'Runtime settings': 'Paramètres d’exécution',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Un build peut cibler plusieurs plateformes à la fois. [Sélectionnez une sortie sur la ligne de commande](/reference/cli/build/) pour le restreindre. Configurez les workers et les fichiers à l’initialisation du module.',
    none: 'néant',
    App: 'App',
    Export: 'Exporter',
};
