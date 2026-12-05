// The nsis extension's page, its README (extensions/nsis/README.md), in Polish, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Program instalacyjny dla systemu Windows, z którego aktualizuje się aplikacja Windows.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Kompilacja dla systemu Windows zapisuje obok folderu aplikacji plik `-setup.exe` nazwany tak jak aplikacja. Instaluje on aplikację dla bieżącego użytkownika, ze skrótem w menu Start, jej schematami URL i typami plików oraz dezinstalatorem; Ustawienia pokazują aplikację z polem `author` z `package.json` jako wydawcą. Gdy klucz podpisywania jest w zmiennych środowiskowych, program instalacyjny i jego dezinstalator są podpisywane. Aplikacja Windows z `app.updater` aktualizuje się z niego.',
    Platforms: 'Platformy',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Zawiera w `third_party/nsis/` licencję NSIS 3.11 (zlib oraz MIT dla wtyczki System), ponieważ program instalacyjny zawiera moduł startowy (stub) i wtyczki NSIS; pochodzenie opisuje plik README w tym folderze.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `nsis` z instalatorem zajmuje jego miejsce, a `app: { without: ['nsis'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory, a `app.installers` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
