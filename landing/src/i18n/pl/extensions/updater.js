// The updater extension's page, its README (extensions/updater/README.md), in Polish, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Własne aktualizacje aplikacji desktopowej, każda sprawdzana na podstawie podpisu Ed25519.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` pobiera wersję znalezioną przez `updater.check`, instaluje ją, gdy jej podpis się zgadza, a potem zamyka aplikację i otwiera nową wersję.',
    Options: 'Opcje',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` je włącza: `{ url, publicKey }`, czyli adres manifestu, w którym jest wymieniona aktualizacja, i klucz publiczny Ed25519, który ją sprawdza. `npx crossbind app key updater` tworzy parę kluczy; budowanie z kluczem prywatnym w `CROSSBIND_UPDATER_PRIVATE_KEY` zapisuje obok aplikacji aktualizację dla każdej platformy i jej podpisany manifest.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux i Windows. Aplikacja Linux aktualizuje się z tego, co tworzy `tar-gz`, a aplikacja Windows – z tego, co tworzy `nsis`. Aplikacja iOS lub Android aktualizuje się przez swój sklep, a aplikacja Windows zainstalowana z pakietu MSIX – przez system Windows: `updater.check()` jest tam odrzucane.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `updater`. Rozszerzenie z `replaces: 'updater'` ją przejmuje; `app: { without: ['updater'] }` w `crossbind.config.js` je pomija. Wraz z nim znika też aktualizacja, którą tworzy. Pominięcie go przy ustawionym `app.updater` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) opisuje manifest i to, gdzie go umieścić.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Zawiera w `native/monocypher/` bibliotekę Monocypher 4.0.3 (BSD-2-Clause lub CC0-1.0), której implementacje Ed25519 i SHA-512 sprawdzają aktualizację; pochodzenie opisuje plik README w tym folderze.',
};
