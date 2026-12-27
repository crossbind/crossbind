// The guide's "Installers and signing" page (src/guide/pages/installers.js) in German, keyed by its English.
export default {
    'Installers and signing': 'Installer und Signierung',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Das Disk-Image, das Debian-Paket, das Setup-Programm und die Archive, die der Build einer Desktop-App schreibt, und die Schlüssel, die eine App für macOS oder Windows signieren.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` schreibt die Installer einer Desktop-App neben sie: ein Disk-Image unter macOS, ein Debian-Paket, ein tar.gz und auf Wunsch ein Snap unter Linux sowie ein Setup-Programm, ein zip und auf Wunsch ein MSIX-Paket unter Windows. Schlüssel in der Umgebung signieren Apps für macOS und Windows; ohne sie wird die App trotzdem gebaut, und der Build warnt, was ihre Nutzer sehen werden.',
    'What each platform gets': 'Was jede Plattform bekommt',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: ein Disk-Image mit der App neben einem Link auf „Applications“, damit sie dorthin gezogen werden kann.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: ein Debian-Paket, das die App nach `/usr/lib/<package>` legt, ihren Befehl nach `/usr/bin` und ihren Eintrag und ihr Symbol ins Menü.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: der Ordner der App, der sich überall entpacken lässt, wo Schreibrechte bestehen.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: ein Snap für den Snap Store, das nur entsteht, wo `extensions` [`snap()`](/extensions/snap/) auflistet.',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: ein Setup-Programm, das die App für das aktuelle Benutzerkonto installiert, ohne Administratorrechte, in `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: der Ordner der App, signiert.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: ein MSIX-Paket, das nur auf Wunsch erstellt wird. Mit `msix({ name, publisher, publisherDisplayName })` trägt es die Identität, die der [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) der App gibt, und bleibt unsigniert, da der Store es signiert; mit `msix()` in `extensions` ist es zum Weitergeben gedacht, signiert mit dem Schlüssel der App.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Das Debian-Paket** hängt von WebKitGTK 4.1 (2.40 oder neuer), GTK 3 und den Paketen ab, die seine Erweiterungen in `linux.depends` nennen; `apt install ./<name>-linux-<arch>.deb` installiert sie mit. Sein Name ist `name` in Kleinbuchstaben, mit Bindestrichen statt Unterstrichen, und Maintainer und Beschreibung kommen aus `author` und `description` in `package.json`. Es ist nicht signiert: apt prüft Repositorys, nicht Pakete.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Das Setup-Programm** fügt die App dem Startmenü und der App-Liste in den Einstellungen hinzu, deren „Deinstallieren“ die App entfernt und ihre Daten behält. Wo die WebView2 Runtime fehlt, lädt es den Installer von Microsoft herunter und führt ihn aus, nachdem es die Signatur von Microsoft geprüft hat. Während die App läuft, bittet ein Update oder eine Deinstallation darum, sie zuerst zu schließen. `/S` installiert ohne Fenster.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**Das tar.gz und das zip** registrieren weder die Link-Schemas der App noch einen Menüeintrag.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Das Paket, die Verknüpfung und der Ordner tragen den Namen der App, daher stoppt `crossbind build` vor dem Kompilieren bei einem `name`, das keinen gültigen Debian-Namen ergibt, oder bei einem App-Namen mit einem der Zeichen `< > : / | ? *` oder mit einem Leerzeichen oder Punkt am Ende.',
    'Choosing installers': 'Installer auswählen',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Ein Build führt jeden Installer seiner Plattform aus; `without` listet die, die er überspringen soll.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Das liefert nur ein Disk-Image und ein Debian-Paket aus. Mit gelistetem Updater behältst du `tar-gz` für Linux und `nsis` für Windows: Sie tragen die [Updates](/guide/updates/) der App. Jeder Installer ist eine [Erweiterung](/guide/using-extensions/), sodass eine eigene ein Format wie AppImage hinzufügen kann.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Das Setup-Programm und das MSIX-Paket brauchen die ID der App, die `app({ id })` setzt, wie oben; eine neue App aus der Vorlage hat eine. Ohne sie lässt der Build das Setup-Programm weg und meldet das, und er bricht ab, wo `extensions` `msix()` auflistet.',
    'Signing a macOS app': 'Eine macOS-App signieren',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Ohne Schlüssel signiert der Build eine macOS-App ad hoc, und sie öffnet sich nur auf dem Mac, der sie gebaut hat. Mit einer Developer-ID-Identität signiert der Build die App damit, in der Hardened Runtime. Mit einem zusätzlichen API-Schlüssel für App Store Connect notarisiert Apple die App, und der Build heftet das Ticket an, bevor er das Disk-Image erstellt, sodass die App auf jedem Mac startet, auch offline. Das Disk-Image selbst bleibt unsigniert.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Eine Codesignatur-Identität im Schlüsselbund, über Name oder Hash, etwa `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'Die `.p8`-Datei des API-Schlüssels, die App Store Connect einmalig ausgibt, oder ihr Text, wie ihn ein CI-Secret enthält.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'Die ID des Schlüssels. Nicht nötig, solange die Datei den Namen behält, den App Store Connect ihr gibt, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'Die Aussteller-ID (Issuer ID) des Teams, zu dem der Schlüssel gehört.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Auf deinem eigenen Mac legen `crossbind config set APPLE_API_KEY <its .p8 file>` und `crossbind config set APPLE_API_ISSUER <its issuer ID>` den Schlüssel in `~/.crossbind/config.json` ab, das den Pfad der Datei aufnimmt und nie den Text des Schlüssels selbst; eine Variable, die die Umgebung setzt, hat jeweils Vorrang.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'Der API-Schlüssel allein signiert nichts, da er auch Uploads in den [App Store](/guide/app-store/) dient: Ohne Identität wird die App ad hoc signiert. Der Build stoppt vor dem Kompilieren, wenn dem Schlüsselbund die Identität fehlt oder wenn zwei seiner Identitäten denselben Namen tragen, wie nach einer Verlängerung.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Das Notarisieren dauert ein paar Minuten; der Build gibt nach zwei Stunden auf, und eine Ablehnung stoppt ihn mit dem Log von Apple. Eine signierte, aber nicht notarisierte App öffnet sich auf einem anderen Mac erst, nachdem sie in den Systemeinstellungen erlaubt wurde.',
    'Signing a Windows app': 'Eine Windows-App signieren',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Ohne Schlüssel bleiben eine Windows-App und ihr Setup-Programm unsigniert, daher warnt SmartScreen nach einem Download vor ihnen. Mit einem Schlüssel in der Umgebung signiert der Build die App, das Setup-Programm und dessen Deinstallationsprogramm mit Authenticode und einem Zeitstempel, mithilfe von jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'Der Schlüssel kann jeder sein, den jsign annimmt: ein Schlüsseldienst in der Cloud (Azure Artifact Signing, früher Trusted Signing; Azure Key Vault; AWS oder Google Cloud KMS; SSL.com eSigner) oder eine PKCS#12-Datei. Schlüsseldateien erreichen den Container schreibgeschützt, und Passwörter erscheinen nie auf einer Befehlszeile:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Der Speichertyp von jsign, etwa `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` oder `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Der Schlüsselspeicher: der Endpunkt oder Name des Dienstes oder die PKCS#12-Datei.',
    "The key's name in it.": 'Der Name des Schlüssels darin.',
    "Its password, or the service's access token.": 'Sein Passwort oder das Zugriffstoken des Dienstes.',
    "The key's password, where it is not the store's.":
        'Das Passwort des Schlüssels, wo es nicht das des Speichers ist.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Die Zertifikatskette als `.p7b`-Datei, für einen Cloud-Schlüssel, der ohne eine kommt.',
    'The timestamp server.': 'Der Zeitstempelserver.',
    'With Azure Artifact Signing, for example:': 'Mit Azure Artifact Signing zum Beispiel:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Ein Hardware-Token kann nicht signieren: Der Container erreicht es nicht. SmartScreen vertraut einem Zertifikat, sobald seine Downloads eine Reputation aufbauen, daher können die ersten Downloads mit einem neuen Zertifikat noch eine Warnung zeigen.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Vollständige Referenz: [Installer und Signierung](/reference/app/installers/).',
};
