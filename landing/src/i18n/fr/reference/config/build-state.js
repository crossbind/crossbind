// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in French, keyed by its English.
export default {
    'Targets and build state': 'Cibles et état du build',
    'A platform defines the machines available to a build.':
        'Une plateforme définit les machines disponibles pour un build.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Une plateforme définit les machines disponibles pour un build. Une sortie indique lesquelles de ces machines elle peut utiliser. crossbind sélectionne leurs combinaisons compatibles avant d’invoquer un outil.',
    'One target': 'Une cible',
    'The public platform name, such as `macos`.': 'Le nom public de la plateforme, comme `macos`.',
    'The architecture or device choice for the platform.': 'L’architecture ou le choix d’appareil pour la plateforme.',
    '`st` or `mt`.': '`st` ou `mt`.',
    '`release` by default, or `debug`.': '`release` par défaut, ou `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'La sortie sélectionnée. Un compilateur peut partager une archive entre sorties, si bien que `compileFlags` est évalué sans sortie.',
    'Machine information provided by the platform.': 'Informations sur la machine fournies par la plateforme.',
    'Choosing targets': 'Choisir les cibles',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Un projet peut choisir plusieurs sorties et plateformes. Utilisez `crossbind build -p host` pour sélectionner la plateforme de la machine actuelle. Demandez une seule architecture avec `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Les sorties navigateur, edge et Node utilisent `wasm`. Par défaut\u00a0: wasm32, monothread. Un build multithread pour navigateur nécessite l’isolation cross-origin.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Choisissez `-a wasm64` explicitement quand la sortie et l’environnement d’exécution le prennent en charge.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Choisissez `wasi-cli` pour une commande ou `wasi-http` pour un composant HTTP sur `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Les machines sont `arm64`, `x64` et `arm` en 32 bits, parfois la seule qu’un téléviseur exécute. Le paquet propre à une bibliothèque compile les trois. Une app compile `arm` dans son paquet pour téléviseurs, et aucune autre sortie ne le fait à moins que vous ne la nommiez. React Native demande son module natif depuis Gradle.',
    'Extension context': 'Contexte de l’extension',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Lisez les arguments de la fonction de rappel de votre extension. Le [descripteur](/reference/extension-api/descriptor/) détermine les fonctions de rappel qu’appelle crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        'Les [paramètres du projet](/reference/config/crossbind-config/) s’appliquent à la cible sélectionnée. Les extensions reçoivent leurs propres options.',
    Reuse: 'Réutilisation',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Le dossier `.crossbind` du projet contient les fichiers intermédiaires. De nouvelles listes de fichiers d’en-tête exposés peuvent créer des répertoires de bridges distincts. Une liste inchangée réutilise le même répertoire.',
    'Machine settings': 'Paramètres locaux',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        'Les [paramètres locaux](/reference/cli/config/) appartiennent aux extensions qui les déclarent.',
    'Target-specific settings': 'Paramètres propres à la cible',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Utilisez des [fonctions de la cible](/reference/config/crossbind-config/#target-specs) pour les flags, l’environnement et les données.',
    'Build tools': 'Outils de build',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Utilisez [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) pour les utilitaires de recette.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Utilisez `device` ou `simulator` pour distinguer les SDK.',
};
