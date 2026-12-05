// The deb extension's page, its README (extensions/deb/README.md), in Polish, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Pakiet .deb dla systemu Linux, którego zależności instalują bibliotekę WebKitGTK.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Kompilacja dla systemu Linux zapisuje obok folderu aplikacji plik `.deb` nazwany tak jak aplikacja. Jego zależności instalują biblioteki WebKitGTK i GTK, na których działa aplikacja, oraz wszystko, co wymieniają jej rozszerzenia.',
    Platforms: 'Platformy',
    'Linux, x64 and arm64.': 'Linux, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `deb` z instalatorem zajmuje jego miejsce, a `app: { without: ['deb'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory, a `app.installers` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
