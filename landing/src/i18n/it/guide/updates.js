// The guide's "Updates" page (src/guide/pages/updates.js) in Italian, keyed by its English.
export default {
    Updates: 'Aggiornamenti',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Un’app desktop che si aggiorna da sola: la coppia di chiavi, l’aggiornamento firmato che scrive la build e il codice della pagina che ne cerca uno e lo installa.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Un’app desktop può aggiornarsi da sola dall’indirizzo in `updater({ url })`, con aggiornamenti firmati da una chiave che possiedi solo tu. La build scrive ogni aggiornamento accanto all’app, e la tua pagina decide quando installarne uno. Le app iOS e Android si aggiornano tramite i loro store, e un’app Windows installata dal suo pacchetto MSIX tramite Windows: lì la Promise di `updater.check()` viene rifiutata.',
    'The key': 'La chiave',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` installa l’updater e lo elenca, e `crossbind app key updater` crea la coppia di chiavi. La chiave pubblica va nella sua chiamata, accanto all’indirizzo del manifest dell’aggiornamento:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'La chiave privata va in `CROSSBIND_UPDATER_PRIVATE_KEY` dove viene compilata l’app, e da nessun’altra parte: chi la possiede può firmare un aggiornamento che l’app installa.',
    'What the build writes': 'Cosa scrive la build',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Con la chiave privata, `crossbind app build` scrive l’aggiornamento di ogni app desktop accanto all’app, firmato con Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, il manifest: la versione di `package.json`, il file dell’aggiornamento e la sua firma.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'Il file dell’aggiornamento: su macOS `dist/<name>-darwin-<arch>.app.zip`, l’app firmata e notarizzata; su Linux il `.tar.gz` dell’installer `tar-gz`; su Windows il programma di installazione dell’installer `nsis`. Per questo `app({ installers })` deve mantenere questi due.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Carica entrambi dove punta `url`, il file accanto al manifest; `{platform}` è `darwin`, `linux` o `win32`, e `{arch}` è `x64` o `arm64`. Una release GitHub funziona così com’è: [GitHub Releases](/guide/github-releases/#updates) li carica e fornisce l’indirizzo.',
    'Checking from the page': 'Cercare aggiornamenti dalla pagina',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'La pagina cerca un aggiornamento e lo installa quando decide di farlo, per esempio dopo che chi la usa ha acconsentito; l’app non chiede mai da sola:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` si risolve con `{ version }` quando la versione del manifest è più recente di quella dell’app (secondo semver), altrimenti con `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` scarica il file e lo installa solo se la firma copre l’ID dell’app, la piattaforma, l’architettura, la versione e lo SHA-512 del file. L’app poi si chiude e apre la nuova versione, quindi salva prima ciò che ti serve; la Promise viene rifiutata se l’installazione non riesce.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Si esegue un solo controllo o una sola installazione alla volta; nel frattempo un’altra richiesta viene rifiutata. Un manifest oltre 64 KiB o un file oltre 2 GiB non viene accettato.',
    'In development, `check()` works but `install()` replaces nothing.':
        'In sviluppo, `check()` funziona ma `install()` non sostituisce nulla.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Il C++ dell’app chiama le stesse funzioni per nome, con `invoke("updater.check", …)` da `<crossbind/extension.h>`.',
    'How it installs': 'Come si installa',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** il bundle nello zip prende il posto dell’app e si apre.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** la cartella nell’archivio prende il posto dell’app, e il suo eseguibile si apre.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** il programma di installazione attende fino a 30 secondi che l’app si chiuda, installa l’aggiornamento e lo apre; se l’app non si chiude, riapre quella vecchia.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'Su macOS e Linux lo scambio avviene in un solo passaggio, supportato dai file system locali come APFS ed ext4; su una condivisione di rete l’aggiornamento non riesce e l’app resta com’è. Un’app si aggiorna solo dove chi la usa può modificarla: un’app macOS eseguita dalla sua immagine disco o dalla cartella dei download si aggiorna una volta spostata in Applicazioni, e un’app Linux installata dal suo pacchetto Debian si aggiorna tramite il gestore di pacchetti.',
    'Who an update comes from': 'Da chi arriva un aggiornamento',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Un’app firmata per la sua piattaforma accetta aggiornamenti solo dal proprio firmatario, quindi la chiave dell’updater da sola non può installare nient’altro:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** il bundle nello zip deve soddisfare il requisito dichiarato dalla firma dell’app stessa; per un Developer ID, questo indica il suo identificatore e il team.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** il programma di installazione deve avere una firma Authenticode considerata attendibile da Windows, il cui certificato ha lo stesso nome comune di quello dell’app. Un nome comune è solo un nome: qualsiasi autorità considerata attendibile da Windows può certificarlo per chiunque ritenga che lo possieda, e Windows non verifica alcuna revoca per esso.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Un certificato rinnovato mantiene il team e il nome comune, quindi i suoi aggiornamenti si installano. Un’app firmata ad hoc o non firmata, e un’app Linux, accettano qualsiasi aggiornamento firmato dalla chiave. Un’app Windows firmata con un certificato che Windows non considera attendibile, come uno autofirmato, non installa alcun aggiornamento e spiega perché.',
    'What the build checks': 'Cosa verifica la build',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` si ferma prima di compilare a meno che `url` sia https (o http su localhost) e indichi un manifest, la chiave pubblica sia valida, la versione in `package.json` sia semver e la chiave privata sia la coppia della chiave pubblica.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'L’estensione [updater](/extensions/updater/) fa tutto questo; un’app desktop la ha solo dove la sua configurazione la elenca. Riferimento completo: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
