// The updater extension's page, its README (extensions/updater/README.md), in Polish, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Własne aktualizacje aplikacji desktopowej, każda sprawdzana na podstawie podpisu Ed25519.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'To polecenie instaluje je menedżerem pakietów aplikacji i wpisuje na listę w pliku `crossbind.config.js` aplikacji, razem z adresem manifestu, w którym jest wymieniona aktualizacja, i kluczem publicznym Ed25519, który ją sprawdza:',
    Use: 'Użycie',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` pobiera wersję znalezioną przez `updater.check`, instaluje ją, gdy jej podpis się zgadza, a potem zamyka aplikację i otwiera nową wersję.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` tworzy parę kluczy; budowanie z kluczem prywatnym w `CROSSBIND_UPDATER_PRIVATE_KEY` zapisuje obok aplikacji aktualizację każdej platformy i jej podpisany manifest.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux i Windows. Aplikacja Linux aktualizuje się z tego, co tworzy `tar-gz`, a aplikacja Windows – z tego, co tworzy `nsis`. Aplikacja iOS lub Android aktualizuje się przez swój sklep, a aplikacja Windows zainstalowana z pakietu MSIX – przez system Windows: `updater.check()` jest tam odrzucane.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Sklep, którego kompilacja nie przyjmuje własnej aktualizacji aplikacji, jak Microsoft Store i Mac App Store, pomija moduł aktualizacji w kompilacji, którą publikuje. GitHub Releases odczytuje jego url, aby ostrzec, gdy aplikacja nie zaktualizowałaby się z najnowszego wydania.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) opisuje manifest i to, gdzie go umieścić.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Zawiera w `native/monocypher/` bibliotekę Monocypher 4.0.3 (BSD-2-Clause lub CC0-1.0), której implementacje Ed25519 i SHA-512 sprawdzają aktualizację; pochodzenie opisuje plik README w tym folderze.',
};
