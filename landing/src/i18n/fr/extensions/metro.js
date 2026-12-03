// The metro extension's page, its README (extensions/metro/README.md), in French, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` autour de la configuration de Metro, pour les apps React Native et Expo, et Expo sur le Web.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` donne à Metro une promesse de la configuration, que Metro et Expo attendent\u00a0: il enveloppe donc les autres surcouches, et une surcouche qui complète la configuration, comme celle d’une bibliothèque de styles, se place à l’intérieur.',
    "Expo's web": 'Expo sur le Web',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` et `expo export --platform web` s’exécutent tels quels. Dans une app avec `react-native-web`, la configuration prépare les dépendances du build web avant le démarrage de Metro, le serveur de développement sert le code de liaison que demande la page, et un export place `crossbind.js` et `crossbind.wasm` à côté de la page.',
    Replace: 'Remplacer',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Une extension nommée `metro` que déclare `crossbind.config.js`, dotée de sa propre intégration, prend sa place.',
};
