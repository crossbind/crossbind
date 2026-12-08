// The guide's "Electron" page (src/guide/pages/electron.js) in French, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Chargez un addon Node-API dans le processus principal d’Electron, appelez-le depuis la fenêtre et empaquetez l’app.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Le processus principal d’Electron est Node.js\u00a0: il charge donc le même addon Node-API que crossbind compile pour [Node.js](/guide/node/#addon). La fenêtre n’a pas accès à Node.js\u00a0: un script de préchargement expose les appels dont elle a besoin, et le processus principal y répond par IPC.',
    Setup: 'Mise en place',
    'Start from the template:': 'Partez du modèle\u00a0:',
    'Or, in an existing app, add this config and build the addon:':
        'Ou, dans une app existante, ajoutez cette configuration et compilez l’addon\u00a0:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'Le C++ va dans `src/native`. Le build écrit les addons de cette machine, un par architecture, sous la forme `dist/my-app.<platform>-<arch>.node`, ainsi que le loader `dist/my-app.native.cjs`, qui en choisit un à l’exécution. `-p darwin,linux,win32` compile pour les trois plateformes de bureau.',
    'The addon in the main process': 'L’addon dans le processus principal',
    'Load the addon in the main process and answer the window over IPC:':
        'Chargez l’addon dans le processus principal et répondez à la fenêtre par IPC\u00a0:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'La page appelle `await window.native.sample()` et conserve le bac à sable d’Electron. Une bibliothèque précompilée fonctionne de la même façon\u00a0: installez son paquet `-standalone-napi` et importez-le dans le processus principal, comme avec [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Rien n’est recompilé pour chaque version d’Electron\u00a0: l’ABI de Node-API est stable, donc le même addon se charge dans Node.js et dans Electron, sous Windows aussi, et `electron-rebuild` est inutile.',
    Packaging: 'Empaquetage',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Gardez la sortie de crossbind hors de l’archive asar\u00a0: le code natif d’une bibliothèque lit ses données, comme `proj.db`, avec des API de fichiers qui ne peuvent pas ouvrir un fichier à l’intérieur de l’archive. Avec electron-builder\u00a0:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` déplace la sortie d’electron-builder hors de `dist`, où écrit crossbind, et `dist/prebuilt` (les bibliothèques statiques à partir desquelles l’addon a été lié) reste hors de l’app. Empaquetez chaque plateforme avec ses addons dans `dist`\u202f; le loader choisit celui de la machine.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Le paquet `-standalone-napi` d’une bibliothèque garde ses données dans son propre `dist/data`\u00a0: sortez donc aussi `node_modules/@crossbind/**` de l’archive. Electron Forge utilise `packagerConfig.asar.unpackDir: 'dist'` et, avec pnpm, demande aussi `node-linker=hoisted`.",
    Limits: 'Limites',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Les addons macOS ne se compilent que sur un Mac**, avec les outils en ligne de commande de Xcode. Les addons Linux et Windows se compilent dans Docker sur n’importe quelle machine, Mac compris.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Un seul environnement Node par processus.** L’addon ne peut pas être chargé une seconde fois dans un worker `worker_threads` du processus principal\u202f; la promesse de `initNative()` y est rejetée avec une erreur.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) est une app complète, empaquetée avec electron-builder, avec un test que la CI exécute sur macOS, Linux et Windows.',
};
