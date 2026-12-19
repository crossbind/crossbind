// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in French, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Installe une extension et la liste dans crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` installe le paquet d’une extension et la liste dans `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installe un paquet d’extension (un nom, `name@version` ou un chemin) avec le gestionnaire de paquets de votre projet et l’ajoute à `extensions` dans `crossbind.config.js`. Une bibliothèque arrive avec ses paquets pour les plateformes que compile le projet, ou celles que nomme `-p`. Le relancer pour le même paquet ne change rien. Sous Windows, le nom ou le chemin ne peut contenir ni espaces, ni guillemets, ni d’autres caractères que lit le shell.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Les plateformes pour lesquelles installer les paquets d’une bibliothèque, comme `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'les plateformes de `crossbind.config.js`. Si vous omettez `platforms`, passez `-p` à `crossbind add`.',
};
