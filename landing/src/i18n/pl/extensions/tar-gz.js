// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Polish, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Archiwum dla systemu Linux, z którego aktualizuje się aplikacja Linux.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Kompilacja dla systemu Linux zapisuje obok folderu aplikacji plik `.tar.gz` nazwany tak jak aplikacja: samą aplikację, którą można rozpakować w dowolnym miejscu z prawem zapisu dla użytkownika i która niczego nie rejestruje. Aplikacja Linux z `app.updater` aktualizuje się z tego archiwum.',
    Platforms: 'Platformy',
    'Linux, x64 and arm64.': 'Linux, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `tar-gz` z instalatorem zajmuje jego miejsce, a `app: { without: ['tar-gz'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory, a `app.installers` wskazuje te, które uruchamia budowanie, na przykład `['dmg']`.",
};
