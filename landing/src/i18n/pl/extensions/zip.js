// The zip extension's page, its README (extensions/zip/README.md), in Polish, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Archiwum zip dla systemu Windows, dla osób, które nie chcą programu instalacyjnego.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Kompilacja dla systemu Windows zapisuje obok folderu aplikacji archiwum `.zip` z podpisaną aplikacją. Niczego nie rejestruje ono w systemie.',
    Platforms: 'Platformy',
    'Windows, x64 and arm64.': 'Windows, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `zip` z instalatorem zajmuje jego miejsce, a `app: { without: ['zip'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory, a `app.installers` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
