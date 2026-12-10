// The guide's "Next.js" page (src/guide/pages/nextjs.js) in French, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Ajoutez crossbind à une app Next.js\u00a0: crossbind(nextConfig) autour de sa configuration, avec Turbopack ou webpack, et le C++ appelé depuis un composant client.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js n’a pas de liste de plugins\u00a0: `crossbind()` enveloppe donc sa configuration, à partir de Next 16, avec Turbopack, son outil par défaut, ou webpack (`--webpack`). Le C++ s’exécute dans le navigateur\u00a0: c’est donc un composant client qui l’appelle.',
    'Set up': 'Mise en place',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Une configuration CommonJS l’accepte de la même façon, `module.exports = crossbind(nextConfig)`, et une configuration qui est une fonction le reste\u00a0: `crossbind((phase) => ({ ... }))`. L’App Router et le Pages Router l’acceptent de la même manière.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Appelez le C++ depuis un composant client, avec `initNative()` dans un effet\u00a0:',
    'What the wrapper adds': 'Ce qu’ajoute la surcouche',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` place `crossbind.js` et `crossbind.wasm` sous `/_next/static/crossbind/`, que sert `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` sert le code de liaison de débogage sous `/_crossbind/`, lié à nouveau après une modification du C++ quand la page le demande\u00a0: rechargez la page.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Une page multithread, avec `target.runtime: 'mt'`, reçoit les en-têtes d’isolation sur chaque route, de `next dev` et de `next start`. Un export statique (`output: 'export'`) n’a pas de serveur, donc son hébergeur les envoie\u00a0: [Threads et workers](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'En plus de vos propres clés, la surcouche ajoute les `rules` et `resolveAlias` de Turbopack, le hook `webpack`, sous `next dev` une entrée `rewrites` pour `/_crossbind/:file`, les `headers` d’isolation pour un build `mt`, et `compiler.runAfterProductionCompile`, qui s’exécute après le vôtre.',
    'C++ on the server, and apps': 'Le C++ sur le serveur, et les apps',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'La surcouche compile le wasm du navigateur. Un gestionnaire de route ou un composant serveur qui a besoin de C++ sur le serveur utilise un build Node\u00a0: voir [Node.js](/guide/node/). `crossbind app build` crée une app de bureau ou mobile à partir de l’export statique du site, son C++ s’exécutant nativement dans l’app\u00a0: voir [Apps](/guide/apps/), et [L’outil](/reference/cli/app/#tool) pour la façon dont il exécute Next.',
    'Check it': 'Vérifier',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`\u00a0: l’appel C++ renvoie son résultat, et le code de liaison répond 200 à `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`\u00a0: `.next/static/crossbind/` contient `crossbind.js` et `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`\u00a0: la même page fonctionne.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Les deux à nouveau avec `--webpack`, si le projet compile avec webpack.',
    Pitfalls: 'Pièges',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Un composant serveur qui appelle du C++.** Appelez-le depuis un composant client, avec `initNative()` dans un effet.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Un nouvel import sous Turbopack.** Turbopack prend en compte les imports `cargo:` et les fichiers d’en-tête des dépendances au chargement de la configuration\u00a0: après en avoir ajouté un, redémarrez `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Un autre nom d’hôte.** Next refuse ses fichiers `/_next/*` à un serveur de développement ouvert sous un nom d’hôte autre que le sien, comme `127.0.0.1` pour un serveur sur `localhost`\u00a0: ouvrez l’hôte qu’il affiche, ou définissez `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 ou version antérieure.** `crossbind(nextConfig)` a besoin de Next 16\u00a0: de son hook de build et de son dossier de sortie de développement.',
};
