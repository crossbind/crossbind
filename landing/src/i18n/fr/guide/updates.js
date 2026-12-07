// The guide's "Updates" page (src/guide/pages/updates.js) in French, keyed by its English.
export default {
    Updates: 'Mises à jour',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Une app de bureau qui se met à jour elle-même\u00a0: la paire de clés, la mise à jour signée qu’écrit le build, et le code de la page qui en cherche une et l’installe.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Une app de bureau peut se mettre à jour elle-même depuis l’adresse indiquée dans `updater({ url })`, avec des mises à jour signées par une clé que personne d’autre que vous ne détient. Le build écrit chaque mise à jour à côté de l’app, et votre page décide quand en installer une. Les apps iOS et Android se mettent à jour par leurs stores, et une app Windows installée depuis son paquet MSIX, par Windows\u00a0: `updater.check()` y renvoie une promesse rejetée.',
    'The key': 'La clé',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` installe l’updater et le liste, et `crossbind app key updater` crée la paire de clés. La clé publique va dans son appel, à côté de l’adresse du manifeste de la mise à jour\u00a0:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'La clé privée va dans `CROSSBIND_UPDATER_PRIVATE_KEY`, là où l’app est compilée, et nulle part ailleurs\u00a0: quiconque la détient peut signer une mise à jour que l’app installera.',
    'What the build writes': 'Ce qu’écrit le build',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Avec la clé privée, `crossbind app build` écrit la mise à jour de chaque app de bureau à côté de l’app, signée avec Ed25519\u00a0:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, le manifeste\u00a0: la version du fichier `package.json`, le fichier de la mise à jour et sa signature.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'Le fichier de la mise à jour\u00a0: sur macOS, `dist/<name>-darwin-<arch>.app.zip`, l’app signée et notarisée\u202f; sur Linux, le `.tar.gz` de l’installateur `tar-gz`\u202f; sur Windows, le programme d’installation de l’installateur `nsis`. `app({ installers })` doit donc conserver ces deux installateurs.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Envoyez les deux là où pointe `url`, le fichier à côté du manifeste\u202f; `{platform}` vaut `darwin`, `linux` ou `win32`, et `{arch}` vaut `x64` ou `arm64`. Une release GitHub convient telle quelle\u00a0: [GitHub Releases](/guide/github-releases/#updates) les envoie et donne l’adresse.',
    'Checking from the page': 'Vérifier depuis la page',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'La page cherche une mise à jour et l’installe quand elle le décide, par exemple après l’accord de la personne qui utilise l’app\u202f; l’app ne demande jamais rien d’elle-même\u00a0:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` se résout avec `{ version }` quand la version du manifeste est plus récente que celle de l’app (selon semver), sinon avec `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` télécharge le fichier et ne l’installe que si la signature couvre l’identifiant, la plateforme, l’architecture et la version de l’app, ainsi que le SHA-512 du fichier. L’app se ferme ensuite et ouvre la nouvelle version\u00a0: enregistrez donc d’abord ce dont vous avez besoin\u202f; la promesse est rejetée si l’installation échoue.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Une seule vérification ou installation s’exécute à la fois\u202f; une autre lancée entre-temps est rejetée. Un manifeste de plus de 64\u00a0KiB ou un fichier de plus de 2\u00a0GiB échoue.',
    'In development, `check()` works but `install()` replaces nothing.':
        'En développement, `check()` fonctionne mais `install()` ne remplace rien.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Le C++ de l’app appelle les mêmes fonctions par leur nom, avec `invoke("updater.check", …)` de `<crossbind/extension.h>`.',
    'How it installs': 'Comment la mise à jour s’installe',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS\u00a0:** le bundle contenu dans le zip prend la place de l’app, puis s’ouvre.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux\u00a0:** le dossier contenu dans l’archive prend la place de l’app, puis son exécutable s’ouvre.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows\u00a0:** le programme d’installation attend jusqu’à 30 secondes que l’app se ferme, installe la mise à jour et l’ouvre\u202f; si l’app ne se ferme pas, il rouvre l’ancienne version.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'Sur macOS et Linux, le remplacement se fait en une seule étape, ce que permettent les systèmes de fichiers locaux comme APFS et ext4\u202f; sur un partage réseau, la mise à jour échoue et l’app reste telle quelle. Une app ne se met à jour que là où la personne qui l’utilise peut la modifier\u00a0: une app macOS lancée depuis son image disque ou son dossier de téléchargement se met à jour une fois déplacée dans Applications, et une app Linux installée depuis son paquet Debian se met à jour par le gestionnaire de paquets.',
    'Who an update comes from': 'De qui vient une mise à jour',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Une app signée pour sa plateforme n’accepte que les mises à jour de son propre signataire, si bien que la clé de l’updater ne peut à elle seule rien installer d’autre\u00a0:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS\u00a0:** le bundle contenu dans le zip doit satisfaire l’exigence qu’énonce la signature de l’app elle-même\u202f; pour un Developer ID, cette exigence nomme l’identifiant et l’équipe de l’app.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows\u00a0:** le programme d’installation doit porter une signature Authenticode à laquelle Windows fait confiance, et dont le certificat a le même nom commun que celui de l’app. Un nom commun n’est qu’un nom\u00a0: toute autorité de certification à laquelle Windows fait confiance peut le certifier pour quiconque elle estime en être titulaire, et Windows ne vérifie aucune révocation pour ce nom.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Un certificat renouvelé conserve l’équipe et le nom commun\u00a0: ses mises à jour s’installent donc. Une app signée ad hoc ou pas du tout et une app Linux acceptent toute mise à jour que la clé a signée. Une app Windows signée avec un certificat auquel Windows ne fait pas confiance, comme un certificat autosigné, n’installe aucune mise à jour et indique pourquoi.',
    'What the build checks': 'Ce que vérifie le build',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` s’arrête avant de compiler, sauf si `url` est en https (ou en http sur localhost) et nomme un manifeste, si la clé publique est valide, si la version du fichier `package.json` suit semver et si la clé privée forme une paire avec la clé publique.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'L’extension [updater](/extensions/updater/) fait tout cela\u202f; une app de bureau ne l’a que là où sa configuration la liste. Référence complète\u00a0: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
