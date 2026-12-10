// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Polish, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Wymienia licencje zależności natywnych oraz zapisuje informacje o licencjach i SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` wymienia kod natywny dołączany przez budowanie, z jego licencją, i zapisuje pliki z informacjami o licencjach oraz pliki SBOM, które zawiera wydanie.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Wypisuje każdą dołączoną zależność natywną z jej licencją SPDX, wersją natywną i adresem URL źródła oraz oznacza zależności z licencją copyleft znakiem `!`. Zapisuje plik tylko wtedy, gdy wymaga tego opcja.',
    'Writes a third-party notices file in Markdown.':
        'Zapisuje plik z informacjami o licencjach oprogramowania innych firm w formacie Markdown.',
    'Writes a CycloneDX SBOM.': 'Zapisuje SBOM w formacie CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` albo ścieżka z `crossbind.provenance.sbom` pakietu',
    'Writes the list with each license text.': 'Zapisuje listę z tekstem każdej licencji.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Kończy się kodem niezerowym, gdy brakuje pola licencji lub nie jest ono prawidłowym identyfikatorem SPDX. Z `-e` także wtedy, gdy w pliku binarnym brakuje informacji, której wymaga licencja dołączonej warstwy uruchomieniowej.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Dodaje to, co plik binarny tej platformy linkuje statycznie poza grafem pakietów: dołączone kopie źródeł (vendored) i biblioteki uruchomieniowe łańcucha narzędzi.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Dodaje warstwę uruchomieniową crossbind, którą wkompilowuje addon dla `--platform`; bez `--platform` tę, którą dołącza jego moduł ładujący.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Dodaje to, co aplikacja zawiera oprócz swoich pakietów: warstwę uruchomieniową crossbind, silnik Hermes, plik `jsi.cpp` z JSI i bibliotekę webview/webview, dla aplikacji wskazanej przez `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Dodaje bibliotekę libc z projektu musl, którą linkuje statyczny plik wykonywalny musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Z `-e node`: zapisuje `LICENSE` i `sbom.cdx.json` pakietu Node-API oraz pole licencji w jego `package.json`.',
};
