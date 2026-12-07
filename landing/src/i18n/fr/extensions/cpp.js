// The cpp extension's page, its README (extensions/cpp/README.md), in French, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'Fichiers d’en-tête C et C++, tels que crossbind les expose à JavaScript via SWIG, avec les réglages qu’une bibliothèque donne aux siens.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Cela l’installe avec le gestionnaire de paquets du projet et la liste dans `crossbind.config.js`, où elle reçoit l’emplacement des fichiers d’en-tête du projet et ce qu’il expose :',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Une bibliothèque qui fournit des fichiers d’en-tête l’apporte depuis son propre `crossbind.extension.js`, avec ce dont SWIG a besoin pour les lire, qui ne s’applique qu’aux fichiers d’en-tête de cette bibliothèque : un projet qui n’importe que les fichiers d’en-tête de ses bibliothèques n’installe rien.',
    Use: 'Utilisation',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Les fichiers d’en-tête propres au projet exposent chaque fonction et chaque classe, celui d’une bibliothèque ce que l’app en importe, et un module SWIG (`.i`) à côté d’un fichier d’en-tête ce qu’il indique. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) liste chaque réglage, et [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) ce qui est exposé.',
    Platforms: 'Plateformes',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Toutes les plateformes pour lesquelles crossbind construit. Sur un Mac, `@crossbind/bridge-tools` exécute SWIG et le préprocesseur pour chaque pont sauf celui d’Android, et les images de la chaîne d’outils les exécutent pour le reste. `crossbind doctor` vérifie que les outils de pont se chargent.',
};
