// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in French, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` dans la liste des plugins de Rsbuild.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild s’appuie sur Rspack, avec lequel l’extension webpack de crossbind compile la page\u00a0: elle ajoute la règle des fichiers d’en-tête et des fichiers `.rs`, et place `crossbind.js` et `crossbind.wasm` à côté du build de production. Les serveurs de développement et d’aperçu de Rsbuild envoient les en-têtes HTTP qui isolent la page, et le serveur de développement reçoit le middleware qui lie et sert le code de liaison que demande le code de démarrage, et recharge la page après la modification d’une source native.',
    Replace: 'Remplacer',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `rsbuild` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
