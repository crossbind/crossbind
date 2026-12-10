// The guide's "Quick start" page (src/guide/pages/quick-start.js) in French, keyed by its English.
export default {
    'Quick start': 'Démarrage rapide',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Les prérequis, un projet nouveau ou existant, et votre premier appel au C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Générez un nouveau projet, ou ajoutez crossbind à une app existante. Dans les deux cas, vous obtenez `crossbind()` dans la configuration de votre bundler, un fichier `crossbind.config.js` et un fichier d’en-tête que vous importez depuis JavaScript.',
    'Rather try it first?': 'Envie d’essayer d’abord\u202f?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'Le [tutoriel](/tutorial/) s’exécute dans votre navigateur, sans rien à installer\u00a0: de courtes étapes, d’une première fonction jusqu’à Rust et aux paquets.',
    Prerequisites: 'Prérequis',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Les toolchains sont fournies sous forme d’images Docker, si bien qu’il vous faut peu de choses sur votre machine\u00a0:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, pour les toolchains WebAssembly, WASI et Android. Le premier build télécharge les images. Sans Docker, les [builds distants](/guide/remote-builds/) les exécutent sur une autre machine.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, pour le mobile uniquement.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** et **CocoaPods**, pour iOS uniquement, sur un Mac. Xcode doit pouvoir trouver Node.js\u202f; consultez [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Une toolchain Rust** (`cargo` et les cibles des plateformes), uniquement pour Rust sur iOS ou macOS, ou avec `RUNNER=LOCAL`. Les autres builds exécutent cargo dans l’image. Consultez la page [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, uniquement pour exécuter les binaires WASI produits et les outils précompilés `-standalone-wasi`.',
    'Set it up with a coding agent': 'Configurer avec un agent de codage',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Vous utilisez un agent de codage comme Claude Code, Codex, Cursor ou Copilot\u202f? Collez-y cette ligne. L’agent installe la skill crossbind, ajoute crossbind au projet et vérifie un appel depuis JavaScript, en suivant [ces instructions](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Vous préférez le faire vous-même\u202f? Lisez la suite.',
    'A new project': 'Un nouveau projet',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Le générateur de projet configure le bundler avec `crossbind()` et un fichier `crossbind.config.js` de départ. Répondez aux questions\u202f; dans le doute, choisissez «\u00a0Web\u00a0», «\u00a0React\u00a0» et «\u00a0Vite\u00a0». Pour une app de bureau ou mobile, choisissez «\u00a0Desktop\u00a0» puis «\u00a0App\u00a0», et suivez ensuite [Apps](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Des arguments répondent aux questions dans l’ordre, pour la CI et les scripts\u00a0:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Installez ensuite les dépendances, lancez le serveur de développement et passez directement à [votre premier appel](#first-call).',
    'An existing project': 'Un projet existant',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Installez crossbind et ajoutez `crossbind()` aux plugins de votre bundler. L’exemple ci-dessous utilise Vite\u202f; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun et Next.js sont traités dans [Plugins de bundler](/reference/extension-options/tools/), Metro dans [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Versions de cette page',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Les commandes d’installation de cette page suivent le tag npm `{tag}`. Quand cette page a été générée, cela correspondait à `{brand}@{release}` ([notes de version]({changelog})) et à `create-crossbind@{creator}`. Pour installer plus tard les mêmes versions, épinglez-les\u00a0:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` lit le fichier `crossbind.config.js` à la racine de votre projet. La configuration minimale définit `paths.config`, à partir duquel se résolvent tous les autres chemins\u00a0:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Toutes les autres options\u00a0: [Configuration](/reference/config/crossbind-config/).',
    'Your first call': 'Votre premier appel',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'Le C++ se trouve dans `src/native`. Déclarez la classe dans un fichier d’en-tête\u00a0: le générateur de bindings ne lit que les fichiers d’en-tête.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Importez le fichier d’en-tête depuis votre app et appelez la classe. Le module du fichier d’en-tête exporte `initNative()`\u202f; un seul appel démarre tous les modules natifs que vous avez importés. Dans un navigateur, le module s’exécute par défaut dans un Web Worker, si bien que chaque appel renvoie une promesse.',
    'First build': 'Premier build',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Le premier `npm run dev` compile dans Docker et prend un moment. Les builds suivants réutilisent le cache, et modifier le fichier d’en-tête recharge la page.',
    'Build for production': 'Compiler pour la production',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Le build de votre bundler compile un build de production via `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Vous compilez pour une autre plateforme\u202f? Chacune a sa page\u00a0: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) et [Exécutables](/guide/executables/).',
    'Where to next': 'Et maintenant\u202f?',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/)\u00a0: ce qui est exposé à JavaScript, et les types C++ et JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Bibliothèques précompilées](/guide/prebuilt-libraries/)\u00a0: utilisez une bibliothèque précompilée plutôt que d’en compiler une.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Fichiers](/guide/files/)\u00a0: où se trouvent les fichiers dans le navigateur, dans Node.js et dans les environnements edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Dépannage](/guide/troubleshooting/)\u00a0: quand le premier build échoue.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Les commandes d’installation de cette page suivent le tag npm par défaut. Quand cette page a été générée, cela correspondait à `{brand}@{release}` ([notes de version]({changelog})) et à `create-crossbind@{creator}`. Pour installer plus tard les mêmes versions, épinglez-les\u00a0:',
};
