// The guide's "Installers and signing" page (src/guide/pages/installers.js) in French, keyed by its English.
export default {
    'Installers and signing': 'Installateurs et signature',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'L’image disque, le paquet Debian, le programme d’installation et les archives que génère le build d’une app de bureau, et les clés qui signent une app macOS ou Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` génère les installateurs d’une app de bureau à côté d’elle\u00a0: une image disque sous macOS, un paquet Debian, un tar.gz et, sur demande, un snap sous Linux, et un programme d’installation, un zip et, sur demande, un paquet MSIX sous Windows. Des clés fournies par l’environnement signent les apps macOS et Windows\u202f; sans elles, l’app se compile quand même, et le build signale ce que verront les personnes qui l’utilisent.',
    'What each platform gets': 'Ce que reçoit chaque plateforme',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`\u00a0: une image disque contenant l’app à côté d’un lien vers le dossier Applications, pour l’y faire glisser.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`\u00a0: un paquet Debian qui place l’app dans `/usr/lib/<package>`, sa commande dans `/usr/bin`, et son entrée et son icône dans le menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`\u00a0: le dossier de l’app, qui se décompresse dans n’importe quel dossier accessible en écriture.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`\u00a0: un snap pour le Snap Store, généré seulement là où `extensions` liste [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`\u00a0: un programme d’installation qui installe l’app pour l’utilisateur actuel, sans droits d’administrateur, dans `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`\u00a0: le dossier de l’app, signé.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`\u00a0: un paquet MSIX, produit uniquement sur demande. Avec `msix({ name, publisher, publisherDisplayName })`, il porte l’identité que le [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) attribue à l’app et reste non signé, puisque le Store le signe\u202f; avec `msix()` dans `extensions`, il est destiné à la distribution directe, signé avec la clé de l’app.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Le paquet Debian** dépend de WebKitGTK 4.1 (2.40 ou version ultérieure), de GTK 3 et des paquets que ses extensions nomment dans `linux.depends`\u202f; `apt install ./<name>-linux-<arch>.deb` les installe avec lui. Son nom est `name` en minuscules, avec des tirets à la place des tirets bas, et son mainteneur et sa description viennent des champs `author` et `description` de `package.json`. Il n’est pas signé\u00a0: apt vérifie les dépôts, pas les paquets.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Le programme d’installation** ajoute l’app au menu Démarrer et à la liste des apps dans les Paramètres, où «\u00a0Désinstaller\u00a0» supprime l’app mais conserve ses données. Si le WebView2 Runtime manque, il télécharge l’installateur de Microsoft et l’exécute après avoir vérifié la signature de Microsoft. Pendant que l’app tourne, une mise à jour ou une désinstallation demande d’abord de la fermer. `/S` installe sans fenêtre.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**Le tar.gz et le zip** n’enregistrent ni les schémas d’URL de l’app ni aucune entrée de menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Le paquet, le raccourci et le dossier prennent le nom de l’app\u00a0: `crossbind build` s’arrête donc avant de compiler si `name` ne donne aucun nom Debian valide, ou si le nom de l’app contient l’un des caractères `< > : / | ? *` ou se termine par un espace ou un point.',
    'Choosing installers': 'Choisir les installateurs',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Un build exécute chaque installateur de sa plateforme\u202f; `without` liste ceux à ignorer.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Cela ne livre qu’une image disque et un paquet Debian. Avec l’updater listé, gardez `tar-gz` pour Linux et `nsis` pour Windows\u00a0: ils portent les [mises à jour](/guide/updates/) de l’app. Chaque installateur est une [extension](/guide/using-extensions/), donc l’une des vôtres peut ajouter un format comme AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Le programme d’installation et le paquet MSIX ont besoin de l’id de l’app, que définit `app({ id })`, comme ci-dessus\u202f; une nouvelle app créée à partir du modèle en a un. Sans lui, le build laisse de côté le programme d’installation et le signale, et s’arrête là où `extensions` liste `msix()`.',
    'Signing a macOS app': 'Signer une app macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Sans clé, le build signe une app macOS en mode ad hoc, et elle ne s’ouvre que sur le Mac qui l’a compilée. Avec une identité Developer ID, le build signe l’app avec celle-ci, en activant le Hardened Runtime. Si vous ajoutez une clé d’API App Store Connect, Apple notarise l’app et le build agrafe le ticket avant de créer l’image disque\u00a0: l’app s’ouvre alors sur n’importe quel Mac, même hors ligne. L’image disque elle-même reste non signée.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Une identité de signature de code du trousseau, par nom ou par empreinte, comme `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'Le fichier `.p8` de la clé d’API, qu’App Store Connect ne fournit qu’une fois, ou son contenu, tel que le stocke un secret de CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'L’ID de la clé. Inutile tant que le fichier garde le nom que lui donne App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'L’ID de l’émetteur (Issuer ID) de l’équipe de la clé.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Sur votre propre Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` et `crossbind config set APPLE_API_ISSUER <its issuer ID>` conservent la clé dans `~/.crossbind/config.json`, qui enregistre le chemin du fichier, jamais le texte de la clé elle-même\u202f; une variable définie dans l’environnement l’emporte sur chacune.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'La clé d’API seule ne signe rien, puisqu’elle sert aussi aux envois vers l’[App Store](/guide/app-store/)\u00a0: sans identité, l’app est signée en mode ad hoc. Le build s’arrête avant de compiler quand le trousseau ne contient pas l’identité, ou quand deux de ses identités portent le même nom, comme après un renouvellement.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'La notarisation prend quelques minutes\u202f; le build abandonne au bout de deux heures, et un refus l’arrête avec le journal d’Apple. Une app signée mais non notarisée ne s’ouvre sur un autre Mac qu’une fois autorisée dans Réglages Système par la personne qui l’utilise.',
    'Signing a Windows app': 'Signer une app Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Sans clé, une app Windows et son programme d’installation restent non signés, si bien que SmartScreen affiche un avertissement après leur téléchargement. Avec une clé dans l’environnement, le build signe l’app, le programme d’installation et son programme de désinstallation avec Authenticode et un horodatage, à l’aide de jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'La clé peut être n’importe laquelle de celles qu’accepte jsign\u00a0: un service de clés dans le cloud (Azure Artifact Signing, anciennement Trusted Signing\u202f; Azure Key Vault\u202f; AWS ou Google Cloud KMS\u202f; SSL.com eSigner) ou un fichier PKCS#12. Les fichiers de clé arrivent dans le conteneur en lecture seule, et les mots de passe n’apparaissent jamais sur une ligne de commande\u00a0:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Le type de magasin de clés pour jsign, comme `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` ou `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Le magasin de clés\u00a0: le point de terminaison ou le nom du service, ou le fichier PKCS#12.',
    "The key's name in it.": 'Le nom de la clé dans ce magasin.',
    "Its password, or the service's access token.": 'Son mot de passe, ou le jeton d’accès du service.',
    "The key's password, where it is not the store's.": 'Le mot de passe de la clé, s’il diffère de celui du magasin.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'La chaîne de certificats, sous forme de fichier `.p7b`, pour une clé cloud qui n’en fournit pas.',
    'The timestamp server.': 'Le serveur d’horodatage.',
    'With Azure Artifact Signing, for example:': 'Avec Azure Artifact Signing, par exemple\u00a0:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Un jeton matériel ne peut pas signer\u00a0: le conteneur n’y a pas accès. SmartScreen accorde sa confiance à un certificat à mesure que ses téléchargements lui bâtissent une réputation\u00a0: les premiers téléchargements d’un nouveau certificat peuvent donc encore déclencher un avertissement.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Référence complète\u00a0: [Installateurs et signature](/reference/app/installers/).',
};
