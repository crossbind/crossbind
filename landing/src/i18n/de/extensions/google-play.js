// The google-play extension's page, its README (extensions/google-play/README.md), in German, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Sendet ein Android-Bundle an einen Test-Track von Google Play, gibt, was die Testgruppe hat, in der Produktion frei, mit dem Anteil eines gestaffelten Roll-outs, und sendet allein den Store-Eintrag der App.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Das installiert sie mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App:',
    Use: 'Verwendung',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Ein Upload baut die Android-App mit dem nächsten versionCode, den Google Play annimmt, und gibt ihr Bundle an die Testgruppe eines Test-Tracks weiter: `internal`, sofern `--track` keinen anderen nennt. `crossbind app upload -p android` ohne Store-Namen nutzt sie. Eine Freigabe gibt die neueste Version der Test-Tracks ohne Build in der Produktion frei, und `--rollout` gibt sie zuerst einem Prozentsatz der Nutzer. Der Store-Eintrag in `store/google-play` mit seinen Texten, Bildern und Einstellungen geht mit einer Freigabe mit oder allein mit `crossbind app store google-play --send`; ein Upload sendet die Versionshinweise.',
    Platforms: 'Plattformen',
    'An Android app.': 'Eine Android-App.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) enthält, was sie vor dem Build braucht und wie sie nach Fehlendem fragt.',
};
