// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in French, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Ajoutez crossbind à un projet Rsbuild\u00a0: crossbind() dans les plugins de Rsbuild, compilé sur son Rspack, avec les en-têtes des serveurs de développement et de prévisualisation.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` dans les plugins de Rsbuild compile la page sur le Rspack de Rsbuild, dans chaque environnement web, et donne aux serveurs de développement et de prévisualisation de Rsbuild ce dont la page a besoin. Il accepte Rsbuild 2, avec n’importe lequel de ses plugins de framework.',
    'Set up': 'Mise en place',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Il se place dans les `plugins` propres à Rsbuild, pas dans `tools.rspack`. Rspack sans Rsbuild l’accepte comme Webpack\u00a0: voir [Webpack et Rspack](/guide/webpack-rspack/). Le reste du projet est le même pour tous les bundlers\u00a0: [Navigateur](/guide/browser/#setup).',
    'What crossbind() adds': 'Ce qu’ajoute crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Les imports de fichiers d’en-tête et de `.rs` deviennent des modules dans chaque environnement web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` place `crossbind.js` et `crossbind.wasm` à côté du build.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` sert le code de liaison, le lie à nouveau et recharge la page après une modification du C++, et envoie les en-têtes d’isolation\u202f; `rsbuild preview` les envoie aussi. En production, c’est l’hébergeur qui les envoie\u00a0: [Threads et workers](/guide/threads/#coop-coep).',
    'Check it': 'Vérifier',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`\u00a0: l’appel C++ de la page renvoie son résultat, sans 404 pour `/crossbind.js` ni `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`\u00a0: `dist/` contient `crossbind.js` et `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`\u00a0: la même page fonctionne depuis le build.',
    Pitfalls: 'Pièges',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Le plugin parmi les outils de Rspack.** Dans `tools.rspack.plugins`, il compile, comme l’intégration Webpack, mais les serveurs de Rsbuild ne reçoivent ni le middleware du code de liaison ni les en-têtes\u00a0: placez-le dans `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Un environnement serveur.** crossbind n’ajoute sa part qu’aux environnements web\u00a0: le C++ s’exécute dans le navigateur.',
};
