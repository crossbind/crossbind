// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in French, keyed by its English.
export default {
    'crossbind ports': 'Ports crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Utilisez une bibliothèque C ou C++ précompilée depuis npm\u00a0: installez-la par plateforme, déclarez-la, importez ses fichiers d’en-tête.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        'crossbind publie 16 bibliothèques natives sous forme de paquets npm précompilés\u00a0: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF et d’autres. Installez le paquet de chaque plateforme que vous ciblez, déclarez-le dans `crossbind.config.js` et importez les fichiers d’en-tête de la bibliothèque elle-même.',
    'Install, list, import': 'Installer, déclarer, importer',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Installez le paquet de votre plateforme et déclarez sa configuration dans `dependencies`. Votre build ne compile que les bindings des fichiers d’en-tête que vous importez, et lie la bibliothèque précompilée.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Le chemin qui suit `@crossbind/port-gdal/` est relatif au dossier include de la bibliothèque\u00a0: `@crossbind/port-gdal/gdal.h` est le `gdal.h` de GDAL lui-même. Seul ce que vous importez est exposé à JavaScript\u202f; consultez [ce qu’expose le fichier d’en-tête d’une bibliothèque](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Méta-paquet et variantes de plateforme',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Chaque bibliothèque forme une famille. Le méta-paquet, `@crossbind/port-gdal`, contient la recette et les métadonnées de licence, et donne le nom sous lequel vous importez les fichiers d’en-tête\u202f; chaque paquet de plateforme en dépend. Installez et déclarez les paquets des plateformes pour lesquelles vous compilez\u00a0: chaque build lie celui de sa cible. Une app React Native en déclare deux\u00a0:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'La recette, les métadonnées de licence et le nom des fichiers d’en-tête. Installé avec chaque variante.',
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
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Le champ npm `license` d’un port est la licence de la bibliothèque qu’il enveloppe, et chaque paquet de plateforme fournit le texte de cette licence dans `LICENSE` (le paquet de GDAL fournit aussi ceux des bibliothèques qu’il intègre, dans `dist/licenses/`). Les paquets ne contiennent ni fichier de mentions de licence ni SBOM\u00a0: générez-les pour ce que lie votre build avec `crossbind licenses --notices --sbom`, qui signale aussi les licences copyleft comme la LGPL de GEOS et de libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Votre propre bibliothèque peut être publiée de la même façon\u00a0: consultez [Publication de paquets](/guide/publishing/).',
    'The catalog': 'Le catalogue',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Le catalogue](/ports/) liste chaque bibliothèque avec sa version amont et sa licence. La page de chaque bibliothèque donne les commandes d’installation pour chaque plateforme et, quand elle en a, des apps interactives qui s’exécutent dans le navigateur, des exemples détaillés et des outils en ligne de commande.',
    'Nothing to build': 'Rien à compiler',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Deux sortes de paquets se passent de build crossbind. Chaque port a un paquet `-standalone-napi` pour Node.js\u00a0: npm installe l’addon précompilé pour votre machine, et le paquet exporte chaque fonction, classe et constante des fichiers d’en-tête publics ([Node.js](/guide/node/#addon)). Pour {count} ports, un paquet `-standalone-wasi` publie les outils en ligne de commande du projet amont sous forme de commandes npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) qui s’exécutent sur wasmtime ([Exécutables](/guide/executables/#tools)). Les deux fournissent un SBOM et un champ `license` qui couvre tout ce qui y est lié.',
    'Rebuilding from source': 'Recompiler depuis les sources',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Pour changer la version d’un port, un flag ou un patch, ajoutez `crossbind.overrides.js` à côté de votre configuration. crossbind recompile alors cette dépendance depuis les sources dans `.crossbind/deps/` pour chaque plateforme cible, et la lie à la place du port.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` recompile une seule fois sans le fichier. iOS prend en compte les remplacements au moment de `pod install`\u00a0: relancez-le donc après les avoir modifiés.',
};
