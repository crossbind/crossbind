// The guide's "Updates" page (src/guide/pages/updates.js) in French, keyed by its English.
export default {
    Updates: 'Mises à jour',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Mettez à jour une app de bureau entière, ou la page d’une app venue d’un store, avec des mises à jour que seule votre clé signe.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Une app de bureau peut se mettre à jour elle-même depuis l’adresse indiquée dans `updater({ url })`, avec des mises à jour signées par une clé que personne d’autre que vous ne détient. Le build écrit chaque mise à jour à côté de l’app, et votre page décide quand en installer une. Une app venue d’un store se met à jour par son store, mais elle peut entre-temps [recevoir une nouvelle page](/guide/updates/#page-updates) de votre serveur.',
    'The key': 'La clé',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` installe l’updater et le liste, et `crossbind key create updater` crée la paire de clés. La clé publique va dans son appel, à côté de l’adresse du manifeste de la mise à jour\u00a0:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'La clé privée va dans `CROSSBIND_UPDATER_PRIVATE_KEY`, là où l’app est compilée, et nulle part ailleurs\u00a0: quiconque la détient peut signer une mise à jour que l’app installera.',
    'What the build writes': 'Ce qu’écrit le build',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Avec la clé privée, `crossbind build` écrit la mise à jour de chaque app de bureau à côté de l’app, signée avec Ed25519\u00a0:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, le manifeste\u00a0: la version du fichier `package.json`, le fichier de la mise à jour et sa signature.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'Le fichier de mise à jour\u00a0: sous macOS, `release/<name>-darwin-<arch>.app.zip`, l’app signée et notarisée\u202f; sous Linux, le `.tar.gz` de l’installateur `tar-gz`\u202f; sous Windows, le programme d’installation de l’installateur `nsis`. Laissez ces empaqueteurs hors de `without`.',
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
    'Updating the page of a store app': 'Mettre à jour la page d’une app de store',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Une app venue de l’App Store, de Google Play ou d’un autre store peut recevoir une nouvelle page de votre serveur sans nouvelle version dans le store\u00a0: son HTML, son CSS, son JavaScript et les fichiers qui les accompagnent. Son C++, ses extensions et leurs options restent tels que le store les a installés. Ajoutez `pageUrl` à l’appel avant d’envoyer l’app au store, car une app qui ne l’a pas ne demande jamais rien\u00a0:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Une app sans version de bureau en dehors des stores n’a pas besoin d’`url`. Dans la page, appelez `updater.ready()` une fois qu’elle s’est affichée et que ses appels au C++ répondent, puis cherchez une mise à jour\u00a0:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` conserve une mise à jour. Si sa page ne l’appelle pas dans les 10\u00a0secondes devant l’utilisateur, ou en trois lancements, l’app revient à la page précédente et n’installe plus cette version.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` montre la nouvelle page à partir du prochain lancement de l’app. Sans lui, chaque fenêtre montre aussitôt la nouvelle page\u00a0: enregistrez donc d’abord ce qu’il vous faut.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Pour envoyer une mise à jour, augmentez la version dans `package.json`, compilez la page pour chaque plateforme avec la clé privée définie, et envoyez le contenu de `release/updates/` là où pointe `pageUrl`, le fichier `.page-update` en dernier\u00a0:',
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Faites de même pour chaque version que vous envoyez à un store, afin que son adresse réponde dès le premier jour. Après un changement du C++, d’une extension ou de crossbind, les apps déjà publiées ne prennent pas la mise à jour, et la commande le dit\u00a0: envoyez ce changement par le store.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Servez-vous-en pour des corrections, des textes et de petits changements. L’App Review Guideline 2.5.2 d’Apple n’autorise pas une app à télécharger du code qui ajoute ou change des fonctionnalités\u00a0: une nouvelle fonctionnalité passe donc par le store. [Mises à jour de la page](/reference/app/updates/#page-updates) donne les fichiers, les limites et les apps auxquelles une mise à jour convient.',
    'What the build checks': 'Ce que vérifie le build',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` s’arrête avant de compiler, sauf si `url` est en https (ou en http sur localhost) et nomme un manifeste, si la clé publique est valide, si la version du fichier `package.json` suit semver et si la clé privée forme une paire avec la clé publique.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'L’extension [updater](/extensions/updater/) fait tout cela\u202f; une app ne l’a que là où sa configuration la liste. Référence complète\u00a0: [Mises à jour](/reference/app/updates/).',
};
