// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Polish, keyed by its English.
export default {
    'Installers and signing': 'Instalatory i podpisywanie',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Obraz dysku, pakiet systemu Debian, program instalacyjny i archiwa zapisywane przez budowanie aplikacji desktopowej oraz klucze, które podpisują aplikację dla systemu macOS lub Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` zapisuje instalatory aplikacji desktopowej obok niej: obraz dysku w systemie macOS, pakiet systemu Debian, archiwum tar.gz i, na żądanie, snap w systemie Linux oraz program instalacyjny, archiwum zip i, na żądanie, pakiet MSIX w systemie Windows. Klucze w środowisku podpisują aplikacje dla systemów macOS i Windows; bez nich aplikacja nadal się buduje, a budowanie ostrzega, co zobaczą jej użytkownicy.',
    'What each platform gets': 'Co dostaje każda platforma',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: obraz dysku z aplikacją obok dowiązania do folderu „Aplikacje”, aby jej użytkownik mógł ją tam przeciągnąć.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: pakiet systemu Debian, który umieszcza aplikację w `/usr/lib/<package>`, jej polecenie w `/usr/bin`, a jej pozycję i ikonę w menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: folder aplikacji, który można rozpakować w dowolnym miejscu z prawem zapisu dla użytkownika.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: snap do sklepu Snap Store, tworzony tylko tam, gdzie `extensions` wymienia [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: program instalacyjny, który instaluje aplikację dla bieżącego użytkownika, bez uprawnień administratora, w `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: folder aplikacji, podpisany.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: pakiet MSIX, tworzony tylko na żądanie. Z `msix({ name, publisher, publisherDisplayName })` zawiera tożsamość, którą aplikacji nadaje sklep [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store), i pozostaje niepodpisany, ponieważ podpisuje go sklep; z `msix()` w `extensions` jest przeznaczony do samodzielnej dystrybucji i podpisany kluczem aplikacji.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Pakiet systemu Debian** zależy od bibliotek WebKitGTK 4.1 (w wersji 2.40 lub nowszej) i GTK 3 oraz od pakietów, które jego rozszerzenia wymieniają w `linux.depends`; `apt install ./<name>-linux-<arch>.deb` instaluje je razem z nim. Jego nazwa to `name` małymi literami, z łącznikami zamiast podkreśleń, a jego opiekun i opis pochodzą z pól `author` i `description` pliku `package.json`. Nie jest podpisany: apt sprawdza repozytoria, a nie pakiety.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Program instalacyjny** dodaje aplikację do menu Start i do listy aplikacji w Ustawieniach, gdzie przycisk „Odinstaluj” usuwa aplikację i zachowuje jej dane. Gdy brakuje środowiska WebView2 Runtime, pobiera instalator firmy Microsoft i uruchamia go po sprawdzeniu podpisu firmy Microsoft. Gdy aplikacja działa, aktualizacja lub odinstalowanie prosi najpierw o jej zamknięcie. `/S` instaluje bez okna.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**Archiwa tar.gz i zip** nie rejestrują ani schematów linków aplikacji, ani pozycji w menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Pakiet, skrót i folder przyjmują nazwę aplikacji, więc `crossbind build` zatrzymuje się przed kompilacją, gdy z `name` nie da się utworzyć nazwy pakietu Debian albo gdy nazwa aplikacji zawiera któryś ze znaków `< > : / | ? *` lub kończy się spacją lub kropką.',
    'Choosing installers': 'Wybór instalatorów',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Budowanie uruchamia każdy instalator swojej platformy, a `without` wymienia te, które ma pominąć.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'To dostarcza tylko obraz dysku i pakiet Debiana. Gdy moduł aktualizacji jest na liście, zachowaj `tar-gz` dla systemu Linux i `nsis` dla systemu Windows: zawierają one [aktualizacje](/guide/updates/) aplikacji. Każdy instalator jest [rozszerzeniem](/guide/using-extensions/), więc Twoje własne może dodać format taki jak AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Program instalacyjny i pakiet MSIX potrzebują identyfikatora aplikacji, który ustawia `app({ id })`, jak powyżej; nowa aplikacja utworzona z szablonu go ma. Bez niego budowanie pomija program instalacyjny i informuje o tym, a zatrzymuje się, gdy `extensions` wymienia `msix()`.',
    'Signing a macOS app': 'Podpisywanie aplikacji dla systemu macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Bez klucza budowanie podpisuje aplikację dla systemu macOS doraźnie (ad hoc) i otwiera się ona tylko na komputerze Mac, który ją zbudował. Z tożsamością Developer ID budowanie podpisuje nią aplikację, w trybie hardened runtime. Jeśli dodatkowo jest klucz API App Store Connect, Apple poświadcza aplikację, a budowanie dołącza bilet poświadczenia przed utworzeniem obrazu dysku, więc aplikacja otwiera się na każdym komputerze Mac, także offline. Sam obraz dysku pozostaje niepodpisany.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Tożsamość podpisywania kodu w pęku kluczy, według nazwy lub skrótu, na przykład `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'Plik `.p8` klucza API, który App Store Connect udostępnia jeden raz, albo jego tekst, tak jak przechowuje go sekret CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'Identyfikator klucza. Niepotrzebny, dopóki plik ma nazwę nadaną przez App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'Identyfikator wystawcy (issuer ID) zespołu klucza.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Na własnym komputerze Mac `crossbind config set APPLE_API_KEY <its .p8 file>` i `crossbind config set APPLE_API_ISSUER <its issuer ID>` przechowują klucz w `~/.crossbind/config.json`, który przyjmuje ścieżkę pliku, a nigdy sam tekst klucza; zmienna ustawiona w środowisku ma pierwszeństwo przed każdym z nich.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'Sam klucz API niczego nie podpisuje, bo służy też do przesyłania do sklepu [App Store](/guide/app-store/): bez tożsamości aplikacja jest podpisywana doraźnie. Budowanie zatrzymuje się przed kompilacją, gdy w pęku kluczy brakuje tożsamości albo gdy dwie jego tożsamości mają tę samą nazwę, jak po odnowieniu.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Poświadczanie trwa kilka minut; budowanie rezygnuje po dwóch godzinach, a odrzucenie zatrzymuje je z logiem od Apple. Podpisana aplikacja, która nie jest poświadczona, otwiera się na innym komputerze Mac dopiero wtedy, gdy jej użytkownik zezwoli na to w aplikacji „Ustawienia systemowe”.',
    'Signing a Windows app': 'Podpisywanie aplikacji dla systemu Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Bez klucza aplikacja dla systemu Windows i jej program instalacyjny pozostają niepodpisane, więc SmartScreen ostrzega o nich po pobraniu. Z kluczem w środowisku budowanie podpisuje aplikację, program instalacyjny i jego dezinstalator przez Authenticode ze znacznikiem czasu, za pomocą narzędzia jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'Klucz może być dowolnym kluczem obsługiwanym przez jsign: usługą kluczy w chmurze (Azure Artifact Signing, dawniej Trusted Signing; Azure Key Vault; AWS lub Google Cloud KMS; SSL.com eSigner) albo plikiem PKCS#12. Pliki kluczy trafiają do kontenera tylko do odczytu, a hasła nigdy nie pojawiają się w wierszu poleceń:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Typ magazynu jsign, na przykład `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` lub `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Magazyn kluczy: punkt końcowy lub nazwa usługi albo plik PKCS#12.',
    "The key's name in it.": 'Nazwa klucza w magazynie.',
    "Its password, or the service's access token.": 'Jego hasło albo token dostępu usługi.',
    "The key's password, where it is not the store's.": 'Hasło klucza, jeśli nie jest takie samo jak hasło magazynu.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Łańcuch certyfikatów jako plik `.p7b`, dla klucza w chmurze, który go nie zawiera.',
    'The timestamp server.': 'Serwer znaczników czasu.',
    'With Azure Artifact Signing, for example:': 'Na przykład z usługą Azure Artifact Signing:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Token sprzętowy nie może podpisywać: kontener nie ma do niego dostępu. SmartScreen ufa certyfikatowi w miarę budowania reputacji przez jego pobrania, więc pierwsze pobrania z nowym certyfikatem mogą nadal wywoływać ostrzeżenia.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Pełna dokumentacja: [Instalatory i podpisywanie](/reference/app/installers/).',
};
