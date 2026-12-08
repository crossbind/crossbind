// The guide's "Prebuilt libraries" page (src/guide/pages/libraries.js) in French, keyed by its English.
export default {
    'Prebuilt libraries': 'Bibliothèques précompilées',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Utiliser une bibliothèque C ou C++ précompilée depuis npm\u00a0: l’ajouter, importer ses fichiers d’en-tête.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 bibliothèques natives sont publiées sous forme de paquets npm précompilés\u00a0: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF et d’autres. `crossbind add` en installe une avec son paquet pour chaque plateforme que vous compilez et la liste dans `crossbind.config.js`\u202f; importez ensuite les fichiers d’en-tête propres à la bibliothèque.',
    'Add, import': 'Ajouter, importer',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` installe la bibliothèque avec ses paquets pour les plateformes que compile le projet, le web, Android et iOS sauf si `-p` en nomme d’autres, et la liste dans `extensions`. Votre build ne compile que les bindings des fichiers d’en-tête que vous importez, et lie la bibliothèque précompilée.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Le chemin qui suit `@crossbind/extension-gdal/` est relatif au dossier include de la bibliothèque\u00a0: `@crossbind/extension-gdal/gdal.h` est le `gdal.h` de GDAL lui-même. Seul ce que vous importez est exposé à JavaScript\u202f; consultez [ce qu’expose le fichier d’en-tête d’une bibliothèque](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Méta-paquet et variantes de plateforme',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Chaque bibliothèque est une famille. Le métapaquet, `@crossbind/extension-gdal`, contient la recette et les métadonnées de licence, donne le nom par lequel vous importez les fichiers d’en-tête et est ce que liste votre configuration\u202f; chaque paquet de plateforme en dépend. Chaque build lie le paquet de plateforme de sa cible\u00a0: `-p` installe ceux d’autres plateformes, et un build pour une plateforme dont le paquet manque s’arrête en le nommant.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'La recette, les métadonnées de licence, le nom des fichiers d’en-tête et ce que liste votre configuration. Installé avec chaque variante.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Bibliothèques wasm32, `st` et `mt`, pour le navigateur, Node.js et les environnements edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Bibliothèques arm64-v8a et x86_64, pour [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Bibliothèques pour appareil et simulateur, sous forme de xcframework, pour [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliothèques arm64 et x64, pour les [addons Node.js](/guide/node/#addon), [Electron](/guide/electron/) et les [exécutables natifs](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Bibliothèques `wasm32-wasip3`, pour les commandes et composants [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addons Node-API précompilés\u00a0: Node.js sans rien à compiler.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Les outils en ligne de commande du projet amont, sous forme de commandes npm qui s’exécutent sur wasmtime.',
    Licenses: 'Licences',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Le champ npm `license` d’une bibliothèque est sa licence amont, et chaque paquet de plateforme fournit le texte de cette licence dans `LICENSE` (le paquet de GDAL fournit aussi ceux des bibliothèques qu’il intègre, dans `dist/licenses/`). Les paquets ne contiennent ni fichier de mentions de licence ni SBOM\u00a0: générez-les pour ce que lie votre build avec `crossbind licenses --notices --sbom`, qui signale aussi les licences copyleft comme la LGPL de GEOS et de libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Votre propre bibliothèque peut être publiée de la même façon\u00a0: consultez [Publication de paquets](/guide/publishing/).',
    'The catalog': 'Le catalogue',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Le catalogue](/extensions/#libraries) liste chaque bibliothèque avec sa version amont et sa licence. La page de chaque bibliothèque donne les commandes d’installation pour chaque plateforme et, quand elle en a, des apps interactives qui s’exécutent dans le navigateur, des exemples détaillés et des outils en ligne de commande.',
    'Nothing to build': 'Rien à compiler',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Deux sortes de paquets se passent de build crossbind. Chaque bibliothèque a un paquet `-standalone-napi` pour Node.js\u00a0: npm installe l’addon précompilé pour votre machine, et le paquet exporte chaque fonction, classe et constante des fichiers d’en-tête publics ([Node.js](/guide/node/#addon)). Pour {count} bibliothèques, un paquet `-standalone-wasi` publie les outils en ligne de commande du projet amont sous forme de commandes npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) qui s’exécutent sur wasmtime ([Exécutables](/guide/executables/#tools)). Les deux fournissent un SBOM et un champ `license` qui couvre tout ce qui y est lié.',
    'Rebuilding from source': 'Recompiler depuis les sources',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Les features d’une bibliothèque activent ce que son précompilé laisse de côté, ou désactivent ce qu’il a\u00a0: `gdal({ features: { jpeg2000: true, curl: false } })`. Une bibliothèque à qui l’on demande d’autres features que celles de son précompilé, ou nommée dans `overrides` pour changer sa version, un flag ou un patch, est recompilée depuis les sources dans `.crossbind/deps/` pour chaque plateforme que vous compilez, et liée à sa place.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` laisse une bibliothèque de côté partout où le graphe la lie. `overrides` et `without` sont lus dans le seul projet en cours de build, et arrêtent la publication d’une bibliothèque qui les contient. `crossbind build --rebuild-deps <names>` recompile une fois sans remplacement. iOS prend en compte les remplacements au `pod install`, relancez-le donc après les avoir modifiés.',
};
