// The esbuild extension's page, its README (extensions/esbuild/README.md), in French, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.":
        '`crossbind()` dans la liste des plugins d’esbuild, et dans celle de Bun.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Le plugin transforme les imports de fichiers d’en-tête et de fichiers `.rs` en modules, et résout un import `cargo:` ou le fichier d’en-tête d’une dépendance vers son fichier. Après chaque build, il place `crossbind.js` et `crossbind.wasm` à côté de la sortie du build, ou là où l’indique `crossbind.config.js`, et la page les charge depuis `publicPath`, ou depuis la racine. Le serveur intégré d’esbuild n’envoie aucun en-tête HTTP\u00a0: une page multithread a donc besoin d’un serveur qui l’isole.',
    Replace: 'Remplacer',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `esbuild` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
