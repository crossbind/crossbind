// The vite extension's page, its README (extensions/vite/README.md), in French, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` dans la liste des plugins de Vite\u00a0: la page d’un build web, celle d’une app et celle d’un aperçu.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Une page importe un fichier d’en-tête comme un module, comme le fait `import { initNative, Native } from './native/native.h'`. `vite` sert le code de liaison que demande le code de démarrage de la page, lié à nouveau après une modification du code natif, et `vite build` place `crossbind.js` et `crossbind.wasm` à côté de la page.",
    Builds: 'Builds',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Un build web\u00a0: du wasm pour un navigateur, multithread si `crossbind.config.js` le demande, que le serveur de développement et `vite preview` servent avec les en-têtes HTTP qui isolent la page.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Le build d’une app, quand `crossbind app build` et `crossbind app dev` lancent Vite\u00a0: l’hôte de l’app, et la session qui ouvre l’app et la rouvre après une modification native.',
    'A preview, which `crossbind app preview` runs.': 'Un aperçu, que lance `crossbind app preview`.',
    Replace: 'Remplacer',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `vite` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
