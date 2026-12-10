// The deb extension's page, its README (extensions/deb/README.md), in Polish, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Pakiet .deb dla systemu Linux, którego zależności instalują bibliotekę WebKitGTK.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Kompilacja dla systemu Linux zapisuje obok folderu aplikacji plik `.deb` nazwany tak jak aplikacja. Jego zależności instalują biblioteki WebKitGTK i GTK, na których działa aplikacja, oraz wszystko, co wymieniają jej rozszerzenia.',
    Platforms: 'Platformy',
    'Linux, x64 and arm64.': 'Linux, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `deb` with an installer takes its place, and `without: ['deb']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Rozszerzenie o nazwie `deb` z instalatorem zajmuje jego miejsce, a `without: ['deb']` w `crossbind.config.js` je pomija. [Dokumentacja referencyjna](/reference/extension-api/publishers/#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[Dokumentacja referencyjna](/reference/app/installers/#installers) opisuje wszystkie instalatory, a `app({ installers })` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
