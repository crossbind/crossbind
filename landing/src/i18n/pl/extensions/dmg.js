// The dmg extension's page, its README (extensions/dmg/README.md), in Polish, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        'Obraz dysku dla systemu macOS, który przechodzi też poświadczenie Apple.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Kompilacja dla systemu macOS zapisuje obok aplikacji plik `.dmg` nazwany tak jak aplikacja: okno z aplikacją i dowiązaniem do folderu „Aplikacje”, do którego użytkownik ją przeciąga. Z identyfikatorem Developer ID i kluczem App Store Connect to właśnie obraz dysku jest poświadczany przez Apple.',
    Platforms: 'Platformy',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `dmg` z instalatorem zajmuje jego miejsce, a `app: { without: ['dmg'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory, a `app.installers` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
