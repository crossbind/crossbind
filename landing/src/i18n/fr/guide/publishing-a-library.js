// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in French, keyed by its English.
export default {
    'Publishing packages': 'Publication de paquets',
    'A library package exports its descriptor from the package root.':
        'Un paquet de bibliothèque exporte son descripteur depuis la racine du paquet.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Un paquet de bibliothèque exporte son descripteur depuis la racine du paquet. Un projet l’installe pour le build et liste l’extension dans sa configuration.',
    'Choose the package layout': 'Choisir la structure du paquet',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Commencez par `npm create crossbind@beta -- my-lib Library Prebuilt` pour une bibliothèque précompilée. Utilisez un seul paquet si les sources et les archives des architectures prises en charge tiennent ensemble. Pour de grosses archives, placez le descripteur dans un paquet de base et listez les [paquets de plateforme](/reference/extension-api/libraries/#libraries) dans `library.packages`.',
    'Write the descriptor': 'Écrire le descripteur',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Déclarez comme dépendances les paquets qu’importe le descripteur. Définissez `type` sur `module`, exportez `./index.js` et ajoutez le mot-clé `crossbind-extension`. Incluez les fichiers d’en-tête et les archives dans les fichiers publiés. Installez les outils de build comme dépendances de développement.',
    'Build and try it': 'Compiler et essayer',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Utilisez `npm pack` pour créer une archive tar. Dans un projet propre qui utilise la bibliothèque, exécutez `crossbind add ./paper-1.0.0.tgz` et appelez l’une de ses fonctions. Vérifiez chaque architecture que vous comptez publier.',
    'Platform packages': 'Paquets de plateforme',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Le paquet de base indique à crossbind où se trouvent les archives de chaque plateforme. Compilez chaque paquet de plateforme avant de l’empaqueter. Le build iOS lie les archives du SDK demandé via le module React Native.',
    'Building upstream sources': 'Compiler des sources amont',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Une [recette](/reference/config/crossbind-build/) peut télécharger, vérifier et patcher une archive de sources. Épinglez la version amont avec `nativeVersion` et le téléchargement avec `sha256`.',
    'Native dependencies': 'Dépendances natives',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Déclarez ensemble les dépendances d’extension et leurs paquets npm. Le graphe de dépendances résolu détermine l’ordre de build et les archives que lie un projet qui les utilise.',
    Licenses: 'Licences',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Livrez la licence amont, identifiez la révision des sources et incluez les mentions du code embarqué. [Vérifiez les licences](/reference/cli/licenses/) dans le build d’un projet qui utilise le paquet avant de publier.',
    'Rust crates': 'Crates Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Un paquet qui livre une crate Rust liste `rust({ crate: '.' })` dans le descripteur. Incluez ses sources et son Cargo.toml pour que les projets qui l’utilisent puissent générer les bindings.",
};
