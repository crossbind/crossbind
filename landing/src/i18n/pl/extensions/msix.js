// The msix extension's page, its README (extensions/msix/README.md), in Polish, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Pakiet MSIX aplikacji Windows: do sklepu Microsoft Store, który go podpisuje, hostuje i aktualizuje, albo do samodzielnej dystrybucji, podpisany kluczem aplikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`, which has it in every app.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`, który ma je w każdej aplikacji.',
    Use: 'Użycie',
    'For the Store, the app installs it and lists it with the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Na potrzeby Store aplikacja instaluje je i wpisuje na listę z tożsamością, którą pokazuje strona Product identity w Partner Center po zarezerwowaniu nazwy aplikacji jako „MSIX or PWA app”:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Kompilacja dla systemu Windows zapisuje wtedy obok folderu aplikacji niepodpisany plik `.msix` nazwany tak jak aplikacja i jej architektura; przyjmuje go Centrum partnerskie, a podpisuje sklep.',
    "A package to hand out instead, with `msix` in `app({ installers })` and no identity, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Pakiet do samodzielnej dystrybucji, z `msix` w `app({ installers })` i bez tożsamości, przyjmuje identyfikator aplikacji jako nazwę, a wydawcę z certyfikatu klucza podpisywania aplikacji (`CROSSBIND_WINDOWS_SIGNING_*`), którym też jest podpisywany. Windows instaluje go tam, gdzie ten certyfikat jest zaufany.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Wersja pochodzi z `package.json`, w postaci `1.2.3.0`. Wersja przedpremierowa, na przykład `1.2.3-beta.1`, zatrzymuje budowanie, ponieważ sklep nie odróżni jej od wydania.',
    "The logos come from `app({ icon })`, and the URL schemes and file types from `app({ urlSchemes })` and `app({ fileTypes })`. The app also opens by its executable's name, as an alias.":
        'Logo pochodzą z `app({ icon })`, a schematy URL i typy plików – z `app({ urlSchemes })` i `app({ fileTypes })`. Aplikację można też otworzyć nazwą jej pliku wykonywalnego, jako aliasem.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Aplikacja zainstalowana z pakietu nie aktualizuje się sama: `updater.check()` jest tam odrzucane, a aktualizuje ją sklep lub nowszy pakiet.',
    Platforms: 'Platformy',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 i nowsze, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `msix` with an installer takes its place, and `without: ['msix']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Rozszerzenie o nazwie `msix` z instalatorem zajmuje jego miejsce, a `without: ['msix']` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) opisuje, co takie rozszerzenie dostarcza.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) opisuje wszystkie instalatory.',
};
