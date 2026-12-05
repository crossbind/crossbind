// The google-play extension's page, its README (extensions/google-play/README.md), in Italian, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Invia un bundle Android a un canale di test di Google Play, pubblica in produzione ciò che hanno i tester, alla quota di un’implementazione graduale, e invia solo la scheda dell’app.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Un caricamento compila l’app Android con il versionCode successivo accettato da Google Play e mette il suo bundle a disposizione dei tester di un canale di test: `internal`, a meno che `--track` non ne indichi un altro. `crossbind app upload -p android` senza nome di store la usa. Un rilascio pubblica in produzione la release più recente dei canali di test, senza build, e `--rollout` la rende disponibile prima a una percentuale degli utenti. La scheda in `store/google-play`, con testi, immagini e impostazioni, va con un rilascio, o da sola con `crossbind app store google-play --send`; un caricamento invia le note della release.',
    Platforms: 'Piattaforme',
    'An Android app.': 'Un’app Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Un’estensione chiamata `google-play` con un modulo di pubblicazione ne prende il posto, e `app: { without: ['google-play'] }` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) spiega cosa deve fornire.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) riporta ciò che serve prima della build e come chiede ciò che manca.',
};
