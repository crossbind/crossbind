// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in French, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Consultez les paramètres locaux que déclarent les extensions de ce projet.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Consultez les paramètres locaux que déclarent les extensions de ce projet. Hors d’un projet, seuls les paramètres intégrés sont disponibles.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Utilisez `crossbind config set NAME value` pour les valeurs ordinaires. Pour un secret, omettez la valeur et saisissez-la à l’invite. La commande indique où un secret est stocké et garde sa valeur hors de la liste. Les paramètres de fichier acceptent des chemins.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Définissez `CROSSBIND_` suivi du nom pour remplacer un paramètre dans ce processus. Par exemple, `CROSSBIND_RUNNER=cloud crossbind build` utilise le runner cloud. Les paramètres ordinaires se trouvent dans `~/.crossbind/config.json`. Les secrets utilisent le trousseau du système.',
    'Settings in an app with the store extensions': 'Paramètres dans une app dotée des extensions de store',
    'Where commands run (crossbind).': 'Où s’exécutent les commandes (crossbind).',
    'The origin of the cloud service (cloud).': 'L’origine du service cloud (cloud).',
    'The cloud token for a CI build (cloud).': 'Le jeton cloud pour un build en CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'La clé d’API App Store Connect, un fichier .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Son identifiant, quand son fichier ne s’appelle pas AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'L’identifiant de son émetteur (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'L’équipe Apple qui signe une app dont la configuration n’en nomme aucune (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Le Developer ID avec lequel une app macOS est signée hors de l’App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Les adresses de vos serveurs de build, séparées par des virgules (remote).',
    'One token per address, in the same order (remote).': 'Un jeton par adresse, dans le même ordre (remote).',
    'The local WASI SDK folder (wasi).': 'Le dossier local du WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Le type de clé qui signe une app Windows, tel que jsign le nomme (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Son fichier, ou son nom dans le service de clés du cloud (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Le nom de la clé qu’il contient (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Son mot de passe (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Le mot de passe propre à la clé (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Ses certificats, quand la clé est fournie sans eux (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Le serveur qui atteste quand un programme a été signé (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Le dépôt où vont les releases, sous la forme owner/name, quand ce n’est pas celui de package.json (github).',
    "What writes to the repository's contents (github).": 'Ce qui écrit dans le contenu du dépôt (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Le compte de service qui envoie, désigné par son adresse e-mail, dont votre propre connexion gcloud obtient le jeton (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Sa clé JSON, quand aucun gcloud n’est connecté (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Un jeton d’accès de ce compte, tel qu’une CI le crée (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'La connexion de votre compte Google, que crée un envoi depuis un terminal (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Le locataire de l’application Entra ID que connaît Partner Center (microsoft-store).',
    'Its client id (microsoft-store).': 'Son ID client (microsoft-store).',
    'Its key (microsoft-store).': 'Sa clé (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'La connexion au compte Ubuntu One pour lequel un snap est enregistré, créée par un envoi dans un terminal (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Le jeton de votre compte Meta, que son tableau de bord crée et qu’un envoi dans un terminal demande (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Le programme ovr-platform-util de Meta, par son chemin ou par son nom dans le PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'La clé qui signe les mises à jour d’une app (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'L’ID de la clé d’accès au bucket où vont les mises à jour de la page (updater).',
    'The secret of that access key (updater).':
        'Le secret de cette clé d’accès (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Le keystore de la clé qui signe une app Android pour un store (android-key).',
    "The key's name in it (android-key).": 'Le nom de la clé qu’il contient (android-key).',
    'Its password (android-key).': 'Son mot de passe (android-key).',
    "The key's own password, where it has one (android-key).":
        'Le mot de passe propre à la clé, si elle en a un (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Le programme de l’éditeur Godot, comme `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, comme `/Applications/MetaXRSimulator.app` (openxr).',
};
