// The google-play extension's page, its README (extensions/google-play/README.md), in French, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Envoie un bundle Android sur un canal de test Google Play, met en production ce dont dispose le groupe de test, selon le pourcentage d’un déploiement progressif, et envoie la fiche de l’app seule.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Un envoi compile l’app Android avec le versionCode suivant qu’accepte Google Play et met son bundle à la disposition des personnes qui testent l’app sur un canal de test\u00a0: `internal`, sauf si `--track` en nomme un autre. `crossbind app upload -p android` sans nom de store l’utilise. Une publication met en production la version la plus récente des canaux de test, sans compiler, et `--rollout` la donne d’abord à un pourcentage des personnes qui utilisent l’app. La fiche de `store/google-play`, avec ses textes, images et paramètres, accompagne une publication, ou part seule avec `crossbind app store google-play --send`\u202f; un envoi transmet les notes de version.',
    Platforms: 'Plateformes',
    'An Android app.': 'Une app Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Une extension nommée `google-play` dotée d’un éditeur prend sa place, et `app: { without: ['google-play'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) indique ce que fournit un éditeur.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) décrit ce dont elle a besoin avant le build, et comment elle demande ce qui manque.',
};
