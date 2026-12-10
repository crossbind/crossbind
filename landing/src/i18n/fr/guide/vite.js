// The guide's "Vite" page (src/guide/pages/vite.js) in French, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Ajoutez crossbind à un projet Vite\u00a0: crossbind() à côté du plugin de votre framework, un serveur de développement qui recompile le wasm, et un build qui le livre.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` dans les plugins de Vite transforme chaque fichier d’en-tête et chaque fichier `.rs` que vous importez en module. `vite` recompile le wasm quand un fichier natif change et recharge la page, et `vite build` le place à côté de votre bundle. React, Vue, Svelte, Solid et Preact n’ont besoin de rien d’autre que leur propre plugin.',
    'Set up': 'Mise en place',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Ajoutez `crossbind()` aux plugins, à côté de celui de votre framework\u00a0:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Le reste du projet, son `crossbind.config.js`, le C++ dans `src/native` et le fichier d’en-tête qu’importe une page, est le même pour tous les bundlers\u00a0: voir [Navigateur](/guide/browser/#setup).',
    'Develop and build': 'Développer et compiler',
    'The plugin:': 'Le plugin\u00a0:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'envoie `Cross-Origin-Opener-Policy` et `Cross-Origin-Embedder-Policy` depuis le serveur de développement et depuis `vite preview`, si bien qu’un build multithread fonctionne sans aucune configuration de serveur de votre part\u202f;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'surveille les sources natives, `paths.native` (`src/native` par défaut)\u00a0: enregistrer un fichier `.cpp`, `.h` ou `.rs` qui s’y trouve recompile le wasm et recharge la page\u202f;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'sert `/crossbind.js`, `/crossbind.wasm` et `/crossbind.data.txt` depuis le build le plus récent\u202f;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'les charge depuis le `base` de Vite, si bien qu’un build avec `--base /app/` fonctionne depuis `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` et `crossbind app build` exécutent aussi Vite, pour créer une app à partir de la page\u00a0: voir [Apps](/guide/apps/).',
    'Threads in production': 'Les threads en production',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Le plugin n’envoie les en-têtes d’isolation que depuis le serveur de développement et `vite preview`. Un build multithread (`target.runtime: 'mt'`) fonctionne dans `vite preview` et échoue chez un hébergeur qui ne les envoie pas, sans que rien dans la sortie du build ne vous prévienne\u00a0: définissez-les chez l’hébergeur, comme le montre [Threads et workers](/guide/threads/#coop-coep) pour chacun. Un build monothread n’en a pas besoin.",
    'Check it': 'Vérifier',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` démarre, et l’onglet «\u00a0Network\u00a0» n’affiche aucune 404 pour `/crossbind.js`, `/crossbind.wasm` ni `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Un appel au C++ renvoie son résultat, après `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` écrit `dist/` avec le bundle, `crossbind.js` et `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` sert le build, et une page multithread a `crossOriginIsolated === true` dans la console.',
    Pitfalls: 'Pièges',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Vos propres en-têtes d’isolation.** Le plugin les envoie déjà en développement et en prévisualisation\u00a0: une couche de plus ne fait que dérouter la prochaine personne qui lira la configuration.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Les chemins de crossbind dans la configuration de Vite.** Le plugin les lit dans `crossbind.config.js`\u00a0: modifiez-les là.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Un autre runtime que celui que vous vouliez.** Les threads ne s’exécutent que si `crossbind.config.js` définit `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Une erreur de build alors que la page se charge encore.** Le serveur de développement affiche l’échec dans sa superposition, et la page exécute le dernier build qui a fonctionné\u00a0: un `npx vite build` affiche l’erreur en entier.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Pas de recompilation après une modification du C++.** Le serveur de développement surveille `paths.native`\u00a0: si les sources ont quitté `src/native`, faites-le pointer vers elles.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Projets complets\u00a0: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) et [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
