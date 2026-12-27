// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Italian, keyed by its English.
export default {
    'Installers and signing': 'Installer e firma',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'L’immagine disco, il pacchetto Debian, il programma di installazione e gli archivi che scrive la build di un’app desktop, e le chiavi che firmano un’app macOS o Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` scrive gli installer di un’app desktop accanto a essa: un’immagine disco su macOS, un pacchetto Debian, un tar.gz e, su richiesta, uno snap su Linux, e un programma di installazione, uno zip e, su richiesta, un pacchetto MSIX su Windows. Le chiavi nell’ambiente firmano le app macOS e Windows; senza di esse l’app si compila comunque, e la build avvisa di ciò che vedrà chi la usa.',
    'What each platform gets': 'Cosa riceve ogni piattaforma',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: un’immagine disco con l’app accanto a un collegamento ad Applicazioni, perché chi la usa ce la trascini.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: un pacchetto Debian che mette l’app in `/usr/lib/<package>`, il suo comando in `/usr/bin` e la sua voce e la sua icona nel menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: la cartella dell’app, che si estrae ovunque chi la usa possa scrivere.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: uno snap per lo Snap Store, creato solo dove `extensions` elenca [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: un programma di installazione che installa l’app per l’utente corrente, senza diritti di amministratore, in `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: la cartella dell’app, firmata.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: un pacchetto MSIX, creato solo su richiesta. Con `msix({ name, publisher, publisherDisplayName })` contiene l’identità che il [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) assegna all’app e resta non firmato, perché lo firma lo Store; con `msix()` in `extensions` è destinato alla distribuzione, firmato con la chiave dell’app.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Il pacchetto Debian** dipende da WebKitGTK 4.1 (2.40 o successiva), GTK 3 e dai pacchetti che le sue estensioni indicano in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` li installa insieme a esso. Il suo nome è `name` in minuscolo, con trattini al posto dei trattini bassi, e il suo manutentore e la sua descrizione vengono da `author` e `description` di `package.json`. Non è firmato: apt verifica i repository, non i pacchetti.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Il programma di installazione** aggiunge l’app al menu Start e all’elenco delle app in Impostazioni, dove «Disinstalla» rimuove l’app e ne conserva i dati. Dove manca WebView2 Runtime, scarica il programma di installazione di Microsoft e lo esegue dopo averne verificato la firma di Microsoft. Mentre l’app è in esecuzione, un aggiornamento o una disinstallazione chiede prima di chiuderla. `/S` installa senza finestra.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**Il tar.gz e lo zip** non registrano né gli schemi dei link dell’app né una voce di menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Il pacchetto, il collegamento e la cartella prendono il nome dell’app, quindi `crossbind build` si ferma prima di compilare se `name` non dà un nome Debian valido, o se il nome dell’app contiene uno tra `< > : / | ? *` o termina con uno spazio o un punto.',
    'Choosing installers': 'Scegliere gli installer',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Una build esegue ogni installer della sua piattaforma; `without` elenca quelli da saltare.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Così si distribuiscono solo un’immagine disco e un pacchetto Debian. Con l’updater elencato, mantieni `tar-gz` per Linux e `nsis` per Windows: portano gli [aggiornamenti](/guide/updates/) dell’app. Ogni installer è un’[estensione](/guide/using-extensions/), quindi una tua può aggiungere un formato come AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Il programma di installazione e il pacchetto MSIX richiedono l’ID dell’app, che imposta `app({ id })`, come sopra; una nuova app creata dal template ne ha uno. Senza, la build lascia fuori il programma di installazione e lo segnala, e si ferma dove `extensions` elenca `msix()`.',
    'Signing a macOS app': 'Firmare un’app macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Senza una chiave, la build firma un’app macOS ad hoc, e l’app si apre solo sul Mac che l’ha compilata. Con un’identità Developer ID, la build firma l’app con essa, con il runtime protetto (hardened runtime). Con anche una chiave API di App Store Connect, Apple notarizza l’app e la build allega il ticket prima di creare l’immagine disco, così l’app si apre su qualsiasi Mac, anche offline. L’immagine disco stessa resta non firmata.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Un’identità di firma del codice nel portachiavi, per nome o hash, come `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'Il file `.p8` della chiave API, che App Store Connect fornisce una sola volta, o il suo testo, come lo conserva un secret della CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'L’ID della chiave. Non serve finché il file mantiene il nome che gli dà App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'L’ID emittente del team della chiave.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Sul tuo Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` e `crossbind config set APPLE_API_ISSUER <its issuer ID>` conservano la chiave in `~/.crossbind/config.json`, che accetta il percorso del file e mai il testo della chiave stessa; una variabile impostata nell’ambiente ha la precedenza su ciascuna.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'La chiave API da sola non firma nulla, perché serve anche per i caricamenti su [App Store](/guide/app-store/): senza un’identità l’app viene firmata ad hoc. La build si ferma prima di compilare quando nel portachiavi manca l’identità, o quando due sue identità hanno lo stesso nome, come dopo un rinnovo.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'La notarizzazione richiede qualche minuto; la build rinuncia dopo due ore, e un rifiuto la ferma con il log di Apple. Un’app firmata ma non notarizzata si apre su un altro Mac solo dopo che chi la usa la consente in Impostazioni di Sistema.',
    'Signing a Windows app': 'Firmare un’app Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Senza una chiave, un’app Windows e il suo programma di installazione restano non firmati, quindi SmartScreen avvisa dopo il download. Con una chiave nell’ambiente, la build firma l’app, il programma di installazione e il suo programma di disinstallazione con Authenticode e un timestamp, usando jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'La chiave può essere qualsiasi chiave accettata da jsign: un servizio di chiavi cloud (Azure Artifact Signing, già Trusted Signing; Azure Key Vault; AWS o Google Cloud KMS; SSL.com eSigner) o un file PKCS#12. I file delle chiavi raggiungono il container in sola lettura, e le password non compaiono mai su una riga di comando:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Il tipo di archivio di jsign, come `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` o `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'L’archivio delle chiavi: l’endpoint o il nome del servizio, o il file PKCS#12.',
    "The key's name in it.": 'Il nome della chiave al suo interno.',
    "Its password, or the service's access token.": 'La sua password, o il token di accesso del servizio.',
    "The key's password, where it is not the store's.": 'La password della chiave, dove non è quella dell’archivio.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'La catena di certificati, come file `.p7b`, per una chiave cloud che ne è priva.',
    'The timestamp server.': 'Il server di timestamp.',
    'With Azure Artifact Signing, for example:': 'Con Azure Artifact Signing, per esempio:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Un token hardware non può firmare: il container non lo raggiunge. SmartScreen si fida di un certificato man mano che i suoi download costruiscono una reputazione, quindi i primi download di un nuovo certificato possono ancora mostrare un avviso.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Riferimento completo: [Installer e firma](/reference/app/installers/).',
};
