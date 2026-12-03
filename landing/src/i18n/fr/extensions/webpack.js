// The webpack extension's page, its README (extensions/webpack/README.md), in French, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` dans la liste des plugins de webpack, et dans celle de Rspack, avec le loader et la partie du serveur de développement dont il a besoin.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'Le plugin ajoute la règle des fichiers d’en-tête et des fichiers `.rs`, et donne au serveur de développement les en-têtes HTTP qui isolent la page et le middleware qui lie et sert, sous le chemin public, le code de liaison que demande le code de démarrage. Un build de production place `crossbind.js` et `crossbind.wasm` à côté de la sortie de webpack, ou là où l’indique `crossbind.config.js`.',
    Replace: 'Remplacer',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `webpack` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
