// The google-play extension's page, its README (extensions/google-play/README.md), in Polish, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Wysyła pakiet aplikacji Android na ścieżkę testów w sklepie Google Play, publikuje to, co mają testerzy, na ścieżce produkcyjnej, z odsetkiem wdrażania etapowego, i wysyła same informacje o aplikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'To polecenie instaluje je menedżerem pakietów aplikacji i wpisuje na listę w pliku `crossbind.config.js` aplikacji:',
    Use: 'Użycie',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Przesyłanie buduje aplikację Android z kolejnym kodem wersji (versionCode), który przyjmie Google Play, i udostępnia jej pakiet testerom ścieżki testów: `internal`, chyba że `--track` wskazuje inną. Używa go `crossbind app upload -p android` bez nazwy sklepu. Wydanie bez budowania publikuje na ścieżce produkcyjnej najnowszą wersję ze ścieżek testów, a `--rollout` najpierw udostępnia ją określonemu odsetkowi użytkowników. Informacje o aplikacji z `store/google-play`, czyli teksty, obrazy i ustawienia, są wysyłane z wydaniem albo osobno przez `crossbind app store google-play --send`; przesyłanie wysyła informacje o wersji.',
    Platforms: 'Platformy',
    'An Android app.': 'Aplikacja Android.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) opisuje, czego rozszerzenie potrzebuje przed budowaniem i jak pyta o to, czego brakuje.',
};
