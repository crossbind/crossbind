// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in French, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Lit et écrit les paramètres locaux dans ~/.crossbind/config.json, et liste toutes les clés.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` lit et écrit les paramètres locaux de cette machine, dans `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Affiche la valeur et la valeur par défaut de `<key>` et de chaque clé dont le nom contient cette chaîne.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Définit une clé dans `~/.crossbind/config.json`. Une clé inconnue est refusée.',
    'Removes a key, so its default applies again.':
        'Supprime une clé, pour que sa valeur par défaut s’applique de nouveau.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Affiche les paramètres locaux (`system`, par défaut). `all` y ajoute la configuration résolue du projet et `project` n’affiche que celle-ci\u202f; les deux exigent donc un projet.',
    'Lists every key with its description and default.':
        'Liste toutes les clés avec leur description et leur valeur par défaut.',
    'The keys:': 'Les clés\u00a0:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Où s’exécutent les étapes de la toolchain\u00a0: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ou `REMOTE`. Variable d’environnement\u00a0: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Adresses des runners pour `RUNNER=REMOTE`. Variables d’environnement\u00a0: les mêmes noms avec le préfixe `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'L’instance crossbind cloud qu’utilisent les commandes de compte et les builds cloud. Variable d’environnement\u00a0: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'L’équipe de développement Xcode avec laquelle les builds iOS sont signés.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'La clé d’importation de cette machine, qui signe le build de production d’une app Android et son bundle pour Google Play, ainsi que son alias dans le keystore\u202f; `crossbind app key upload` définit les deux. Environnement\u00a0: `CROSSBIND_ANDROID_KEYSTORE` et `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'L’adresse e-mail du compte de service sous lequel `crossbind app upload` envoie vers Google Play, via la connexion `gcloud` de cette machine\u00a0: aucune clé de ce compte n’existe donc. Environnement\u00a0: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'La clé JSON de ce compte de service, là où `gcloud` n’est pas disponible, comme dans la CI. Environnement\u00a0: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Le chemin du fichier `.p8` de la clé d’API App Store Connect avec laquelle `crossbind app store --send` et `crossbind app release` atteignent App Store Connect, avec laquelle les envois y parviennent à la place du compte de Xcode, et avec laquelle Apple notarise une app macOS. `crossbind config set` conserve le chemin en entier, jamais le texte de la clé lui-même. Environnement\u00a0: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'L’ID de la clé, qu’indique le nom du fichier quand celui-ci est le `AuthKey_<key id>.p8` d’App Store Connect, et l’ID de l’émetteur (Issuer ID) qu’App Store Connect affiche au-dessus de ses clés. Environnement\u00a0: `CROSSBIND_APPLE_API_KEY_ID` et `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk local, version 34 ou ultérieure, pour les builds WASI avec `RUNNER=LOCAL`. Variable d’environnement\u00a0: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un préfixe de registre depuis lequel télécharger les images épinglées\u202f; le digest de la version reste le même. Variable d’environnement\u00a0: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Une image à utiliser à la place de l’image épinglée. Sans le digest de la version, les builds ne sont plus reproductibles. Variables d’environnement\u00a0: `CROSSBIND_IMAGE_WEB` et ses équivalents.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Les jetons des runners ne sont pas des clés\u00a0: `CROSSBIND_TOKEN` et `CROSSBIND_TOKEN_<IMAGE>` ne viennent que de l’environnement.',
};
