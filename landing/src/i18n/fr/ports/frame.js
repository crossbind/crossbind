// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in French, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, monothread et multithread',
    '`arm64-v8a` devices and the `x86_64` emulator': 'appareils `arm64-v8a` et émulateur `x86_64`',
    '`arm64` devices and simulators': 'appareils et simulateurs `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` et `x64`, macOS 11 ou version ultérieure',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` et `arm64`, glibc 2.28 ou version ultérieure',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` et `arm64`, musl 1.2.5 ou version ultérieure',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` et `arm64`, Windows 10 ou version ultérieure',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, monothread',
    'Built for': 'Compilé pour',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Fonctionne dans les navigateurs\u202f; Node.js et les environnements edge utilisent le même paquet. Compilé pour {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind lui-même est fourni avec votre plugin de bundler\u202f; la page [Plugins de bundler]({href}) couvre Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun et Next.js.',
    'Prebuilt addon': 'Addon précompilé',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Le paquet précompilé ne nécessite aucun build\u00a0: npm installe l’addon qui correspond à la machine, et chaque binding est un export.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Le paquet `-wasm` fonctionne aussi dans Node.js, en un seul fichier pour toutes les plateformes et sans build natif. Lancez Node via crossbind, qui compile chaque fois que les imports natifs changent.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'La page [Node.js]({href}#wasm) présente le build avec lequel démarre une app déployée.',
    'With C++ of your own': 'Avec votre propre code C++',
    'Build the addon': 'Compiler l’addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Vos propres fichiers d’en-tête et la bibliothèque sont compilés en un seul addon. Installez les paquets des plateformes pour lesquelles vous publiez\u202f; l’addon et son loader, `dist/<name>.native.cjs`, se retrouvent dans `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` compile pour la plateforme de cette machine. La page [Node.js]({href}#addon) présente le processus complet.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers, et les environnements edge qui suivent le même modèle, exécutent le paquet `-wasm` sur un seul thread, sans Worker ni OPFS. Un Worker n’a pas de plugin de bundler\u00a0: il accède donc à {name} par un fichier d’en-tête que vous écrivez dans `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Un Worker gratuit dispose de 10\u00a0ms de temps CPU par requête, et chaque offre plafonne la taille d’un Worker\u00a0: comparez le `.wasm` de la bibliothèque à la limite de la vôtre. La page [Edge]({href}#cloudflare-workers) détaille le reste.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud et `wasmtime serve` exécutent un composant HTTP, c’est-à-dire un composant qui exporte `wasi:http/handler`\u00a0: un gestionnaire que vous écrivez dans `src/native`, lié à la bibliothèque {name} du paquet `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Le gestionnaire reçoit chaque requête avec son corps entier. La page [Edge]({href}#http) détaille ce qu’il fait déjà et ce qu’il ne fait pas encore.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Le processus principal d’Electron charge le même addon Node-API que Node.js, sans recompilation pour chaque version d’Electron. Chargez-le dans ce processus et transmettez ses résultats à la fenêtre par IPC\u202f; la fenêtre n’a pas accès à Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Une app empaquetée garde l’addon et ses données hors de l’archive asar, là où le code natif peut les lire\u00a0: `asarUnpack: ['node_modules/@crossbind/**']` dans electron-builder. La page [Electron]({href}) présente la mise en place complète.",
    'Built for {platform} {builds}.': 'Compilé pour {platform} ({builds}).',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Compilé pour {platform} ({builds}) et pour {other} ({otherBuilds}).',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Le processus complet, Expo compris, se trouve sur la page [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Exécutez tels quels les outils en ligne de commande de la bibliothèque {name}, ou compilez votre propre programme\u00a0: `main(int, char**)` dans `src/native`, {name} comme dépendance, compilé en exécutable natif ou en commande WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Votre propre programme\u00a0: `main(int, char**)` dans `src/native`, {name} comme dépendance, compilé en exécutable natif ou en commande WASI.',
    'Prebuilt tools': 'Outils précompilés',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Une commande du projet amont est publiée sous forme d’exécutables npm compilés pour `wasm32-wasip3`. Il leur faut `wasmtime` dans le `PATH`, mais aucun compilateur – voir la page [Exécutables]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} commandes du projet amont sont publiées sous forme d’exécutables npm compilés pour `wasm32-wasip3`. Il leur faut `wasmtime` dans le `PATH`, mais aucun compilateur – voir la page [Exécutables]({href}#tools).',
    'All {count} commands': 'Les {count} commandes',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` compile pour la plateforme de cette machine, `-p linux,linuxmusl,darwin,win32` pour les quatre\u202f; l’exécutable musl est entièrement statique.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[L’outil en ligne de commande de la section Exemples](#{id}) est un programme complet compilé de cette façon.',
    'With your own build system': 'Avec votre propre système de build',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Chaque paquet de plateforme fournit des fichiers d’en-tête, des archives statiques et des fichiers pkg-config sous `dist/prebuilt/<platform>-<arch>-mt-release`\u00a0: ajoutez son `lib/pkgconfig` à `PKG_CONFIG_PATH`, ou l’arborescence à `CMAKE_PREFIX_PATH` quand le projet amont installe des configurations CMake. Une bibliothèque C++, et tout ce qui en lie une, nécessite clang avec `-stdlib=libc++`. La page [Exécutables]({href}#archives) en donne les règles.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Chacun se compose d’un petit fichier d’en-tête C++ et du JavaScript qui l’appelle, avec ce qu’il a affiché lors du build du site. L’onglet **JavaScript uniquement** fait de même avec les fichiers d’en-tête fournis par la bibliothèque {name}, sans fichier C++. Le dernier est un programme C++ complet, compilé pour WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Chacun se compose d’un petit fichier d’en-tête C++ et du JavaScript qui l’appelle, avec ce qu’il a affiché lors du build du site. L’onglet **JavaScript uniquement** fait de même avec les fichiers d’en-tête fournis par la bibliothèque {name}, sans fichier C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Chacun se compose d’un petit fichier d’en-tête C++ et du JavaScript qui l’appelle, avec ce qu’il a affiché lors du build du site. Le dernier est un programme C++ complet, compilé pour WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Chacun se compose d’un petit fichier d’en-tête C++ et du JavaScript qui l’appelle, avec ce qu’il a affiché lors du build du site.',
    'Setup for the JavaScript only examples': 'Configuration des exemples JavaScript uniquement',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Importés directement depuis JavaScript, les fichiers d’en-tête demandent aujourd’hui cette configuration\u202f; ses commentaires expliquent pourquoi.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Builds précompilés\u00a0: {targets}.',
    'no published target yet': 'aucune cible publiée pour l’instant',
    '{summary}.': '{summary}.',
    'Port recipe': 'Recette du port',
    'Upstream source': 'Code source amont',
    'Web and Node.js': 'Web et Node.js',
    'WASI library': 'bibliothèque WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Bibliothèques C et C++ précompilées, chacune compilée à partir de son code source amont épinglé et publiée pour {targets} et {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Bibliothèques C et C++ précompilées, chacune compilée à partir de son code source amont épinglé et publiée pour {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Bibliothèques C et C++ précompilées, chacune compilée à partir de son code source amont épinglé.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} bibliothèques C et C++ précompilées pour le Web, Node.js, iOS, Android et WASI, ainsi que, pour {tools} d’entre elles, leurs outils en ligne de commande sous forme d’exécutables npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} d’entre elles publient aussi leurs outils en ligne de commande sous forme d’exécutables npm qui fonctionnent avec wasmtime\u202f; voir la page [Exécutables]({href}#tools).',
};
