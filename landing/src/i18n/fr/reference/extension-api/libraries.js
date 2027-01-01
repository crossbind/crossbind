// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in French, keyed by its English.
export default {
    'Libraries and package sources': 'Bibliothèques et sources de paquets',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Une extension de bibliothèque décrit l’archive native, les fichiers utilisés avec elle et la façon de la compiler.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Une extension de bibliothèque décrit l’archive native, les fichiers utilisés avec elle et la façon de la compiler. Un projet liste la bibliothèque une seule fois dans `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Associe des noms de plateforme aux paquets qui fournissent leurs archives. Un seul paquet peut servir toutes ses propres plateformes.',
    'Use `false` to compile from source in the consuming project.':
        'Utilisez `false` pour compiler depuis les sources dans le projet qui l’utilise.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Un répertoire de sources ou une liste de répertoires. Exclut `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Préparer et compiler une arborescence de sources](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.':
        'Le dossier de sortie de la bibliothèque, relatif à son paquet.',
    'Library name or names in link order. A function can choose them per target.':
        'Nom ou noms de bibliothèque dans l’ordre de l’édition de liens. Une fonction peut les choisir par cible.',
    'Choose `static` or `shared` where supported.': 'Choisissez `static` ou `shared` là où c’est pris en charge.',
    'Require a threading mode, for example `mt`.': 'Exige un mode de threading, par exemple `mt`.',
    'Compiler arguments required by consumers.':
        'Arguments du compilateur dont ont besoin les projets qui l’utilisent.',
    'Linker arguments required by consumers.':
        'Arguments de l’éditeur de liens dont ont besoin les projets qui l’utilisent.',
    'Default environment for consumers.': 'Environnement par défaut pour les projets qui l’utilisent.',
    'Data files from the library’s built files.': 'Fichiers de données issus des fichiers compilés de la bibliothèque.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Les noms ou préfixes d’environnement propres à la bibliothèque. Une bibliothèque ne peut pas demander toutes les variables avec `*`.',
    'Commands the recipe can build from the library’s source.':
        'Commandes que la recette peut compiler à partir des sources de la bibliothèque.',
    'License information for code bundled with the library.':
        'Informations de licence du code embarqué avec la bibliothèque.',
    'Dependency graph': 'Graphe de dépendances',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Listez les autres bibliothèques dans `extensions` et déclarez leurs paquets dans package.json. Utilisez `features` pour les composants facultatifs. Le `deps` de la recette inclut les dépendances qu’elle utilise. Un projet peut [remplacer des champs](/reference/config/overrides/) sans modifier une bibliothèque installée.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Une bibliothèque Rust déclare `rust({ crate: '.' })` dans les `extensions` de son descripteur. Un projet qui l’utilise voit alors les bindings de la crate tout en gardant son propre langage et ses options de build.",
    'Package sources': 'Sources de paquets',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Choisissez une seule source pour chaque bibliothèque d’une édition de liens. La règle inclut les dépendances indirectes. Par exemple, `gdal()` apporte le port expat. Le `libkml` de Conan apporte aussi expat, même si vous omettez `expat` dans `conan({ … })`. zlib est l’exception : les paquets de Conan [utilisent le port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind vérifie d’abord les noms déclarés. Après avoir résolu les paquets, il vérifie les noms de paquets et de bibliothèques de chaque cible avant de compiler votre code. Par exemple, `tiff()` et le `libtiff` de Conan fournissent tous deux `tiff`. L’erreur nomme les deux sources. Gardez le port ou obtenez du même gestionnaire de paquets les bibliothèques qui doivent partager une dépendance. Changer leur ordre ne permet pas de sélectionner une version.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Une source de paquets résout des paquets nommés depuis un autre gestionnaire de paquets. Par exemple, [Conan](/reference/extension-options/conan/) fournit des bibliothèques C et C++. Listez la source dans `extensions` là où elle est nécessaire. Ses noms de paquets apparaissent aussi dans le `deps` de la recette.',
};
