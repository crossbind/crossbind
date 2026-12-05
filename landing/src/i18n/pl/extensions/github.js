// The github extension's page, its README (extensions/github/README.md), in Polish, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Umieszcza instalatory i aktualizację aplikacji desktopowej w wydaniu w serwisie GitHub.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Przesyłanie buduje aplikację desktopową i umieszcza jej instalatory, a z `app.updater` także jej aktualizację i manifest aktualizacji, w szkicu wydania w serwisie GitHub dla wersji podanej w `package.json`. Wydanie publikuje szkic bez budowania.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows apps.': 'Aplikacje dla systemów macOS, Linux i Windows.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Rozszerzenie o nazwie `github` z wydawcą zajmuje jego miejsce, a `app: { without: ['github'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) opisuje, co takie rozszerzenie dostarcza.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) opisuje wymagany token i adres, na który wskazuje `app.updater.url`.',
};
