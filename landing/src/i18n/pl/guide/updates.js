// The guide's "Updates" page (src/guide/pages/updates.js) in Polish, keyed by its English.
export default {
    Updates: 'Aktualizacje',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Aplikacja desktopowa, która sama się aktualizuje: para kluczy, podpisana aktualizacja zapisywana przez budowanie i kod strony, który ją wykrywa i instaluje.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Aplikacja desktopowa może aktualizować się sama spod adresu w `updater({ url })`, z aktualizacjami podpisanymi kluczem, który masz tylko Ty. Budowanie zapisuje każdą aktualizację obok aplikacji, a Twoja strona decyduje, kiedy ją zainstalować. Aplikacje iOS i Android aktualizują się przez swoje sklepy, a aplikacja Windows zainstalowana z pakietu MSIX przez system Windows: `updater.check()` kończy się tam błędem.',
    'The key': 'Klucz',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` instaluje moduł aktualizacji i wpisuje go na listę, a `crossbind app key updater` tworzy parę kluczy. Klucz publiczny trafia do jego wywołania, obok adresu manifestu aktualizacji:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Klucz prywatny trafia do `CROSSBIND_UPDATER_PRIVATE_KEY` tam, gdzie budowana jest aplikacja, i nigdzie indziej: każdy, kto go ma, może podpisać aktualizację, którą aplikacja zainstaluje.',
    'What the build writes': 'Co zapisuje budowanie',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Z kluczem prywatnym `crossbind app build` zapisuje aktualizację każdej aplikacji desktopowej obok aplikacji, podpisaną algorytmem Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, manifest: wersja z `package.json`, plik aktualizacji i jego podpis.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'Plik aktualizacji: w systemie macOS `dist/<name>-darwin-<arch>.app.zip`, podpisana i poświadczona aplikacja; w systemie Linux `.tar.gz` instalatora `tar-gz`; w systemie Windows program instalacyjny instalatora `nsis`. Dlatego `app({ installers })` musi zachować te dwa.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Prześlij oba pliki tam, gdzie wskazuje `url`, plik obok manifestu; `{platform}` to `darwin`, `linux` lub `win32`, a `{arch}` to `x64` lub `arm64`. Wydanie w serwisie GitHub działa bez zmian: [GitHub Releases](/guide/github-releases/#updates) przesyła je i podaje adres.',
    'Checking from the page': 'Sprawdzanie ze strony',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Strona sprawdza, czy jest aktualizacja, i instaluje ją, kiedy zdecyduje, na przykład po zgodzie użytkownika; aplikacja nigdy nie pyta sama:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` zwraca `{ version }`, gdy wersja w manifeście jest nowsza niż wersja aplikacji (według semver), a w przeciwnym razie `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` pobiera plik i instaluje go tylko wtedy, gdy podpis obejmuje identyfikator aplikacji, platformę, architekturę, wersję i skrót SHA-512 pliku. Aplikacja zamyka się wtedy i otwiera nową wersję, więc najpierw zapisz to, czego potrzebujesz; zwrócony Promise zostaje odrzucony, jeśli instalacja się nie powiedzie.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Naraz działa jedno sprawdzanie lub jedna instalacja; kolejne w tym czasie jest odrzucane. Manifest większy niż 64 KiB lub plik większy niż 2 GiB kończy się błędem.',
    'In development, `check()` works but `install()` replaces nothing.':
        'W trybie deweloperskim `check()` działa, ale `install()` niczego nie zastępuje.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Kod C++ aplikacji wywołuje to samo po nazwie, przez `invoke("updater.check", …)` z `<crossbind/extension.h>`.',
    'How it installs': 'Jak przebiega instalacja',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** pakiet aplikacji z archiwum zip zajmuje miejsce aplikacji i się otwiera.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** folder z archiwum zajmuje miejsce aplikacji, a jego plik wykonywalny się otwiera.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** program instalacyjny czeka do 30 sekund na zamknięcie aplikacji, instaluje aktualizację i ją otwiera; jeśli aplikacja się nie zamknie, ponownie otwiera starą wersję.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'W systemach macOS i Linux zamiana odbywa się w jednym kroku, co obsługują lokalne systemy plików, takie jak APFS i ext4; w udziale sieciowym aktualizacja się nie udaje, a aplikacja pozostaje bez zmian. Aplikacja aktualizuje się tylko tam, gdzie jej użytkownik może ją zmienić: aplikacja dla systemu macOS uruchomiona z obrazu dysku lub folderu pobranych plików aktualizuje się po przeniesieniu do folderu „Aplikacje”, a aplikacja dla systemu Linux zainstalowana z pakietu systemu Debian aktualizuje się przez menedżer pakietów.',
    'Who an update comes from': 'Od kogo pochodzi aktualizacja',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Aplikacja podpisana dla swojej platformy akceptuje aktualizacje tylko od tego samego podpisującego, więc sam klucz aktualizacji nie może zainstalować niczego innego:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** pakiet aplikacji w archiwum zip musi spełniać wymaganie określone we własnym podpisie aplikacji; w przypadku Developer ID wymienia ono jego identyfikator i zespół.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** program instalacyjny musi mieć podpis Authenticode, któremu ufa system Windows, a jego certyfikat musi mieć tę samą nazwę pospolitą (common name) co certyfikat aplikacji. Nazwa pospolita to tylko nazwa: każdy urząd certyfikacji zaufany przez system Windows może ją poświadczyć dla każdego, kogo uzna za jej posiadacza, a Windows nie sprawdza dla niej odwołania.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Odnowiony certyfikat zachowuje zespół i nazwę pospolitą, więc jego aktualizacje się instalują. Aplikacja podpisana doraźnie albo wcale oraz aplikacja dla systemu Linux akceptują każdą aktualizację podpisaną kluczem. Aplikacja dla systemu Windows podpisana certyfikatem, któremu Windows nie ufa, na przykład certyfikatem z podpisem własnym, nie instaluje żadnej aktualizacji i podaje przyczynę.',
    'What the build checks': 'Co sprawdza budowanie',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` zatrzymuje się przed kompilacją, jeśli `url` nie jest adresem https (lub http na localhost) wskazującym manifest, klucz publiczny jest nieprawidłowy, wersja w `package.json` nie jest zgodna z semver albo klucz prywatny nie tworzy pary z kluczem publicznym.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Rozszerzenie [updater](/extensions/updater/) robi to wszystko; aplikacja desktopowa ma je tylko tam, gdzie jej konfiguracja ma je na liście. Pełna dokumentacja: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
