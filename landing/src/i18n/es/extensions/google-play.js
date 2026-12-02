// The google-play extension's page, its README (extensions/google-play/README.md), in Spanish, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Envía un bundle de Android a un segmento de prueba de Google Play, lleva a producción lo que tienen los testers, con el porcentaje de un lanzamiento por etapas, y envía solo la ficha de la app.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Una subida compila la app de Android con el siguiente versionCode que acepta Google Play y publica su bundle para los testers de un segmento de prueba: `internal` salvo que `--track` nombre otro. `crossbind app upload -p android` sin nombre de tienda la usa. Una publicación lleva a producción la versión más reciente que tienen los segmentos de prueba, sin compilar, y `--rollout` la entrega primero a un porcentaje de los usuarios. La ficha de `store/google-play`, sus textos, imágenes y ajustes, se envía con una publicación, o sola con `crossbind app store google-play --send`; una subida envía las notas de la versión.',
    Platforms: 'Plataformas',
    'An Android app.': 'Una app de Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Una extensión llamada `google-play` con un publicador ocupa su lugar, y `app: { without: ['google-play'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) explica qué debe aportar.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) explica lo que necesita antes de la compilación y cómo pide lo que falta.',
};
