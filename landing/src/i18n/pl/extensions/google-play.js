// The google-play extension's page, its README (extensions/google-play/README.md), in Polish, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Wysyła pakiet aplikacji Android na ścieżkę testów w sklepie Google Play, publikuje to, co mają testerzy, na ścieżce produkcyjnej, z odsetkiem wdrażania etapowego, i wysyła same informacje o aplikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Przesyłanie buduje aplikację Android z kolejnym kodem wersji (versionCode), który przyjmie Google Play, i udostępnia jej pakiet testerom ścieżki testów: `internal`, chyba że `--track` wskazuje inną. Używa go `crossbind app upload -p android` bez nazwy sklepu. Wydanie bez budowania publikuje na ścieżce produkcyjnej najnowszą wersję ze ścieżek testów, a `--rollout` najpierw udostępnia ją określonemu odsetkowi użytkowników. Informacje o aplikacji z `store/google-play`, czyli teksty, obrazy i ustawienia, są wysyłane z wydaniem albo osobno przez `crossbind app store google-play --send`; przesyłanie wysyła informacje o wersji.',
    Platforms: 'Platformy',
    'An Android app.': 'Aplikacja Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Rozszerzenie o nazwie `google-play` z wydawcą zajmuje jego miejsce, a `app: { without: ['google-play'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) opisuje, co takie rozszerzenie dostarcza.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) opisuje, czego rozszerzenie potrzebuje przed budowaniem i jak pyta o to, czego brakuje.',
};
