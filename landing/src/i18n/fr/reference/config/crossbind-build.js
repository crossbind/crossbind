// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in French, keyed by its English.
export default {
    'Library recipes': 'Recettes de bibliothèques',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Décrivez comment compiler une bibliothèque sous library.recipe, dans le descripteur de l’extension.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Décrivez comment compiler une bibliothèque sous `library.recipe`, dans le descripteur de l’extension. Ses chemins partent de la racine du paquet.',
    'A local CMake library': 'Une bibliothèque CMake locale',
    'Source trees': 'Arborescences de sources',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Un répertoire local ou une URL de téléchargement. Une fonction peut choisir une source par version ou par plateforme.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Obligatoire pour un téléchargement. Épinglez la version des sources et vérifiez l’empreinte quand vous la mettez à jour.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Une copie locale ignore `.git`, `node_modules`, `.crossbind`, un `dist` à côté d’un package.json, les dossiers de build, de cache et de sortie, le propre `outDir` de la bibliothèque et les projets distincts à l’intérieur du paquet. Un projet imbriqué a son propre package.json et sa propre configuration crossbind. Cela vaut aussi quand le paquet est un sous-dossier des sources.',
    'Prepare a copy': 'Préparer une copie',
    'Patch files applied to the prepared source.': 'Fichiers de patch appliqués aux sources préparées.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Modifications de texte, chacune avec `files`, `find` et une chaîne dans `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Associe des fichiers du paquet à des chemins dans les sources préparées.',
    'Map files to destinations in the package.': 'Associe des fichiers à des destinations dans le paquet.',
    'Build the archive': 'Compiler l’archive',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Arguments du système de build. Une fonction peut examiner la plateforme et les chemins de `deps`.',
    'Environment for the build tools.': 'Environnement des outils de build.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Utilisez `cmake`, `configure` ou `make` de `crossbind/kit`, ou fournissez votre propre fonction de build.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Le kit fournit aussi `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` et `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Pour générer des pages, importez `localPage` depuis `crossbind/kit`. Définissez `name` et `files`. Indiquez un répertoire avec `source` ou laissez le projet compiler la page. Utilisez `prepare(directory, context)` pour modifier la copie préparée pour le paquet.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` vérifie un exécutable ELF64 à partir d’un chemin de fichier ou d’un `Buffer`. Les paramètres `abi`, `libraries` et `allowStatic` sont facultatifs.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` refuse les chemins en double et les liens symboliques. `copyPage(page, directory, files)` vérifie les fichiers indiqués et les copie dans un répertoire nouveau ou vide. `await embedWasm(file, bytes)` remplace un unique marqueur `/* crossbind.wasm */` par les octets Wasm validés sous forme de liste de nombres décimaux.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Utilisez `args` pour les flags de configuration propres au projet. Résolvez les chemins des dépendances à partir de `deps`, y compris les paquets que fournissent les sources de paquets.',
    Reuse: 'Réutilisation',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Plusieurs cibles peuvent partager une même arborescence préparée. Une modification des sources ou des modifications de texte crée une nouvelle arborescence. Dès qu’aucune cible n’utilise plus l’ancienne, le build peut l’écarter.',
    'Consumer builds': 'Builds des projets qui l’utilisent',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Remplacez une recette](/reference/config/overrides/#dependencies) pour essayer un patch avant de publier une nouvelle version.',
    Source: 'Code source',
};
