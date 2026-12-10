// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in French, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild et Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Ajoutez crossbind à un script de build de l’API JS d’esbuild ou de Bun.build\u00a0: crossbind() dans les plugins, et le code de liaison écrit à côté de la sortie.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'L’API JS d’esbuild et `Bun.build` acceptent `crossbind()` dans leurs plugins. Les imports de fichiers d’en-tête et de `.rs` deviennent des modules, un import `cargo:` ou le fichier d’en-tête d’une dépendance se résout vers son fichier, et chaque build écrit `crossbind.js` et `crossbind.wasm` à côté de sa sortie.',
    'Set up': 'Mise en place',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 ou version ultérieure l’accepte via son API JS (`esbuild.build`, `esbuild.context`), avec `bundle: true`\u202f; sa ligne de commande seule n’accepte pas de plugins\u00a0:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 ou version ultérieure, via `Bun.build`\u00a0:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'La page charge le code de liaison depuis le `publicPath` du build, ou depuis la racine du site\u00a0: définissez `publicPath` quand `outdir` est servi depuis un sous-dossier. Le reste du projet est le même pour tous les bundlers\u00a0: [Navigateur](/guide/browser/#setup).',
    "As an app's page": 'Comme page d’une app',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Aucun fichier de configuration n’indique à crossbind quel script compile la page\u00a0: `crossbind.config.js` le nomme donc, comme `app({ build: ['node', 'build.mjs'] })` ou `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). Le script s’exécute avec la plateforme de l’app dans `CROSSBIND_APP_PLATFORM`, et `crossbind()` compile l’hôte de l’app et place la page dans l’app une fois que le build l’a écrite, à côté du `outdir` du build. `crossbind app dev` relance le script à chaque modification et sert lui-même la page\u00a0: [L’outil](/reference/cli/app/#tool).",
    Threads: 'Threads',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'Le `serve` d’esbuild n’envoie aucun de vos en-têtes\u00a0: une page multithread a donc besoin d’un autre serveur en développement, n’importe quel serveur statique qui envoie les deux, comme `serve` avec un `serve.json`, et des en-têtes de l’hébergeur en production\u00a0: [Threads et workers](/guide/threads/#coop-coep).',
    'Check it': 'Vérifier',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Le build se termine avec le code 0, et `dist/` contient le bundle, `crossbind.js` et `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Servi avec l’`index.html` de la page, l’appel C++ renvoie son résultat.',
    Pitfalls: 'Pièges',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Pas de bundle.** Avec `bundle: false`, esbuild laisse l’import du fichier d’en-tête tel quel, et le navigateur ne peut pas charger un fichier d’en-tête.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun avant 1.2.22.** Le plugin effectue l’édition de liens dans `onEnd`, que Bun a ajouté en 1.2.22\u00a0: un Bun plus ancien arrête le build.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Mode watch.** `context.watch()` recompile et refait l’édition de liens après une modification du C++\u202f; rechargez la page pour obtenir le nouveau wasm.',
};
