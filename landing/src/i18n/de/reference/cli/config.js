// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in German, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Liest und schreibt die Einstellungen des Rechners in ~/.crossbind/config.json und listet jeden Schlüssel auf.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` liest und schreibt die Einstellungen dieses Rechners in `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Gibt den Wert und den Standard von `<key>` und von jedem Schlüssel aus, dessen Name ihn enthält.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Setzt einen Schlüssel in `~/.crossbind/config.json`. Ein unbekannter Schlüssel wird abgelehnt.',
    'Removes a key, so its default applies again.': 'Entfernt einen Schlüssel, sodass wieder sein Standard gilt.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Gibt die lokalen Einstellungen aus (`system`, der Standard). `all` fügt die aufgelöste Konfiguration des Projekts hinzu, und `project` gibt nur diese aus; beide brauchen daher ein Projekt.',
    'Lists every key with its description and default.':
        'Listet jeden Schlüssel mit seiner Beschreibung und seinem Standard auf.',
    'The keys:': 'Die Schlüssel:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Wo Toolchain-Schritte laufen: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` oder `REMOTE`. Umgebungsvariable: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Runner-Adressen für `RUNNER=REMOTE`. Umgebungsvariablen: dieselben Namen mit dem Präfix `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Die crossbind cloud der Kontobefehle und Cloud-Builds. Umgebungsvariable: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Das Xcode-Entwicklungsteam, mit dem iOS-Builds signiert werden.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Der Uploadschlüssel dieses Rechners, der den Release-Build einer Android-App und ihr Bundle für Google Play signiert, und sein Alias im Keystore; `crossbind app key upload` setzt beides. Umgebung: `CROSSBIND_ANDROID_KEYSTORE` und `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'Die E-Mail-Adresse des Dienstkontos, als das `crossbind app upload` über die `gcloud`-Anmeldung dieses Rechners zu Google Play hochlädt, sodass kein Schlüssel davon existiert. Umgebung: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'Der JSON-Schlüssel dieses Dienstkontos, wo es kein `gcloud` gibt, etwa in CI. Umgebung: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Der Pfad der `.p8`-Datei des API-Schlüssels von App Store Connect, mit dem `crossbind app store --send` und `crossbind app release` App Store Connect erreichen, Uploads anstelle des Xcode-Kontos dorthin gehen und Apple eine macOS-App notarisiert. `crossbind config set` speichert den vollständigen Pfad und nie den Text des Schlüssels selbst. Umgebung: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'Die ID des Schlüssels, die der Dateiname verrät, wenn er der von App Store Connect ist, `AuthKey_<key id>.p8`, und die Aussteller-ID, die App Store Connect über seinen Schlüsseln anzeigt. Umgebung: `CROSSBIND_APPLE_API_KEY_ID` und `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Ein lokales wasi-sdk ab Version 34 für WASI-Builds unter `RUNNER=LOCAL`. Umgebungsvariable: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Ein Registry-Präfix, von dem die festgelegten Images geladen werden; der Digest der Version bleibt. Umgebungsvariable: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Ein Image, das statt des festgelegten genutzt wird. Ohne den Digest der Version sind Builds nicht mehr reproduzierbar. Umgebungsvariable: `CROSSBIND_IMAGE_WEB` und ähnliche.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Runner-Tokens sind keine Schlüssel: `CROSSBIND_TOKEN` und `CROSSBIND_TOKEN_<IMAGE>` kommen nur aus der Umgebung.',
};
