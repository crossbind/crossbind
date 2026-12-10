// The guide's "Rollup" page (src/guide/pages/rollup.js) in French, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Compilez une bibliothèque ou un outil avec Rollup ou Rolldown et crossbind()\u00a0: les fichiers d’en-tête comme modules, une surveillance des sources natives, et le code de liaison à côté du bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Pour une bibliothèque ou un outil dont vous créez le bundle directement avec Rollup ou Rolldown. Une app a plutôt besoin de [Vite](/guide/vite/), qui exécute les hooks de plugin de Rollup, dont ceux de crossbind, avec un serveur de développement et les en-têtes d’isolation.',
    'Set up': 'Mise en place',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown accepte le même `crossbind()` dans `rolldown.config.js`. Il résout lui-même les paquets, il n’a donc besoin d’aucun plugin node-resolve.',
    'What the plugin does': 'Ce que fait le plugin',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Laisse `/crossbind.js`, le code de liaison, hors du bundle, qui le charge à l’exécution, et résout les imports `cargo:` et les fichiers d’en-tête des dépendances vers leurs fichiers.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Transforme chaque fichier d’en-tête et chaque fichier `.rs` en JavaScript de ses bindings.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'Compile les dépendances, et ajoute les sources natives, `paths.native`, à la surveillance de Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Lie le wasm, et émet `crossbind.js`, `crossbind.wasm` et `crossbind.data.txt` comme ressources du bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup seul n’a pas de chemin de base\u00a0: le bundle les charge donc depuis la racine du site. Il n’a pas non plus de serveur de développement\u00a0: `rollup -c -w` recompile le wasm quand un fichier natif change, et rien ne recharge la page.',
    "As an app's page": 'Comme page d’une app',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` exécute `rollup -c`, ou `rolldown -c` pour un projet doté d’un `rolldown.config.js`, et crée une app de bureau ou mobile à partir de la page ([Apps](/guide/apps/)). `crossbind app dev` sert lui-même la page, que la surveillance de l’outil recompile, et y ouvre l’app\u00a0: [L’outil](/reference/cli/app/#tool) décrit les options de la surveillance et le dossier de la page.',
    Threads: 'Threads',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Une bibliothèque compilée avec `target.runtime: 'mt'` a besoin des en-têtes d’isolation partout où elle s’exécute, et Rollup ne fait qu’écrire le bundle\u00a0: c’est l’app qui l’utilise qui les envoie ([Threads et workers](/guide/threads/#coop-coep)).",
    'Check it': 'Vérifier',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` s’exécute sans erreur, et `dist/` contient votre bundle, `crossbind.js` et `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Avec `-w`, modifier un fichier `.cpp` relance le build.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Un projet qui utilise la bibliothèque l’appelle\u00a0: `await initNative()`, puis la fonction.',
    Pitfalls: 'Pièges',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Des sources natives ailleurs.** La surveillance porte sur `paths.native`, `src/native` par défaut\u00a0: des sources déplacées ailleurs exigent de le définir, sinon leurs modifications ne compilent rien.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Une bibliothèque IIFE ou UMD pour Node.** Le loader attend des modules standard\u00a0: utilisez `esm` ou `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Le code de liaison intégré au bundle de la bibliothèque.** Le plugin laisse `/crossbind.js` de côté, pour que le projet qui utilise la bibliothèque charge celui qu’il a compilé\u00a0: ne l’intégrez pas au bundle.',
};
