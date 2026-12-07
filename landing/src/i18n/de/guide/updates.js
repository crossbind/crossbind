// The guide's "Updates" page (src/guide/pages/updates.js) in German, keyed by its English.
export default {
    Updates: 'Updates',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Eine Desktop-App, die sich selbst aktualisiert: das Schlüsselpaar, das signierte Update, das der Build schreibt, und der Code der Seite, der nach einem Update sucht und es installiert.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Eine Desktop-App kann sich über die Adresse in `updater({ url })` selbst aktualisieren, mit Updates, die ein Schlüssel signiert, den nur du hast. Der Build schreibt jedes Update neben die App, und deine Seite entscheidet, wann eines installiert wird. Apps für iOS und Android werden über ihre Stores aktualisiert und eine Windows-App, die aus ihrem MSIX-Paket installiert wurde, über Windows: `updater.check()` lehnt dort ab.',
    'The key': 'Der Schlüssel',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` installiert den Updater und listet ihn, und `crossbind app key updater` erzeugt das Schlüsselpaar. Der öffentliche Schlüssel kommt in seinen Aufruf, neben die Adresse des Manifests des Updates:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Der private Schlüssel gehört in `CROSSBIND_UPDATER_PRIVATE_KEY`, wo die App gebaut wird, und nirgendwohin sonst: Wer ihn hat, kann ein Update signieren, das die App installiert.',
    'What the build writes': 'Was der Build schreibt',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Mit dem privaten Schlüssel schreibt `crossbind app build` das Update jeder Desktop-App neben die App, signiert mit Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, das Manifest: die Version aus `package.json`, die Datei des Updates und ihre Signatur.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'Die Update-Datei: unter macOS `dist/<name>-darwin-<arch>.app.zip`, die signierte und notarisierte App; unter Linux das `.tar.gz` des Installers `tar-gz`; unter Windows das Setup-Programm des Installers `nsis`. Daher muss `app({ installers })` diese beiden behalten.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Lade beide dorthin hoch, wohin `url` verweist, die Datei neben das Manifest; `{platform}` ist `darwin`, `linux` oder `win32`, und `{arch}` ist `x64` oder `arm64`. Ein GitHub-Release funktioniert, wie es ist: [GitHub Releases](/guide/github-releases/#updates) lädt sie hoch und nennt die Adresse.',
    'Checking from the page': 'Prüfen von der Seite aus',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Die Seite sucht nach einem Update und installiert es, wenn sie es entscheidet, etwa nach einer Zustimmung; die App fragt nie von selbst:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` wird zu `{ version }` aufgelöst, wenn die Version des Manifests neuer ist als die der App (nach semver), sonst zu `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` lädt die Datei herunter und installiert sie nur, wenn die Signatur die ID, Plattform, Architektur und Version der App sowie den SHA-512 der Datei abdeckt. Die App beendet sich dann und öffnet die neue Version, daher speichere vorher, was du brauchst; das Promise wird abgelehnt, wenn die Installation fehlschlägt.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Es läuft immer nur eine Prüfung oder Installation; eine weitere wird währenddessen abgelehnt. Ein Manifest über 64 KiB oder eine Datei über 2 GiB schlägt fehl.',
    'In development, `check()` works but `install()` replaces nothing.':
        'In der Entwicklung funktioniert `check()`, aber `install()` ersetzt nichts.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Das C++ der App ruft dasselbe über den Namen auf, mit `invoke("updater.check", …)` aus `<crossbind/extension.h>`.',
    'How it installs': 'Wie es installiert wird',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** Das Bundle im zip nimmt den Platz der App ein und öffnet sich.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** Der Ordner im Archiv nimmt den Platz der App ein, und seine ausführbare Datei öffnet sich.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** Das Setup-Programm wartet bis zu 30 Sekunden, bis sich die App beendet, installiert das Update und öffnet es; beendet sich die App nicht, öffnet es die alte wieder.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'Unter macOS und Linux geschieht der Austausch in einem Schritt, was lokale Dateisysteme wie APFS und ext4 unterstützen; auf einer Netzwerkfreigabe schlägt das Update fehl, und die App bleibt, wie sie ist. Eine App aktualisiert sich nur dort, wo Schreibrechte für sie bestehen: Eine macOS-App, die aus ihrem Disk-Image oder dem Download-Ordner gestartet wird, aktualisiert sich, sobald sie in den Ordner „Programme“ verschoben ist, und eine Linux-App, die aus ihrem Debian-Paket installiert wurde, aktualisiert sich über den Paketmanager.',
    'Who an update comes from': 'Von wem ein Update kommt',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Eine für ihre Plattform signierte App nimmt nur Updates mit ihrer eigenen Signaturidentität an, daher kann der Updater-Schlüssel allein nichts anderes installieren:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** Das Bundle im zip muss das Designated Requirement erfüllen, das die eigene Signatur der App angibt; bei einer Developer ID nennt es die Kennung und das Team der App.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** Das Setup-Programm muss eine Authenticode-Signatur tragen, der Windows vertraut und deren Zertifikat denselben Common Name hat wie das der App. Ein Common Name ist nur ein Name: Jede Zertifizierungsstelle, der Windows vertraut, darf ihn für jeden zertifizieren, den sie als seinen Inhaber ansieht, und Windows prüft dafür keinen Widerruf.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Ein verlängertes Zertifikat behält das Team und den Common Name, daher werden seine Updates installiert. Eine ad hoc oder gar nicht signierte App und eine Linux-App nehmen jedes Update an, das der Schlüssel signiert hat. Eine Windows-App, die mit einem Zertifikat signiert ist, dem Windows nicht vertraut, etwa einem selbstsignierten, installiert kein Update und nennt den Grund.',
    'What the build checks': 'Was der Build prüft',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` stoppt vor dem Kompilieren, sofern nicht `url` https ist (oder http auf localhost) und ein Manifest nennt, der öffentliche Schlüssel gültig ist, die Version in `package.json` semver entspricht und der private Schlüssel zum öffentlichen passt.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Die Erweiterung [updater](/extensions/updater/) erledigt all das; eine Desktop-App hat sie nur, wo ihre Konfiguration sie listet. Vollständige Referenz: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
