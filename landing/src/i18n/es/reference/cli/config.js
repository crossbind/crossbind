// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Spanish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Lee y escribe los ajustes del equipo en ~/.crossbind/config.json, y enumera todas las claves.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` lee y escribe los ajustes de este equipo, en `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Imprime el valor y el valor predeterminado de `<key>` y de cada clave cuyo nombre lo contiene.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Define una clave en `~/.crossbind/config.json`. Una clave desconocida se rechaza.',
    'Removes a key, so its default applies again.':
        'Elimina una clave, para que vuelva a aplicarse su valor predeterminado.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Imprime los ajustes locales (`system`, el predeterminado). `all` añade la configuración resuelta del proyecto y `project` imprime solo esa, así que ambos necesitan un proyecto.',
    'Lists every key with its description and default.':
        'Enumera todas las claves con su descripción y su valor predeterminado.',
    'The keys:': 'Las claves:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Dónde se ejecutan los pasos de la cadena de herramientas: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` o `REMOTE`. Entorno: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Direcciones de ejecutores para `RUNNER=REMOTE`. Entorno: los mismos nombres con el prefijo `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'El crossbind cloud de los comandos de cuenta y de las compilaciones en la nube. Entorno: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'El equipo de desarrollo de Xcode con el que firman las compilaciones de iOS.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'La clave de subida de este equipo, que firma la compilación de producción de una app de Android y su bundle para Google Play, y su alias en el keystore; `crossbind app key upload` define ambos. Entorno: `CROSSBIND_ANDROID_KEYSTORE` y `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'El correo electrónico de la cuenta de servicio con la que `crossbind app upload` sube a Google Play, mediante el inicio de sesión de `gcloud` de este equipo, de modo que no existe ninguna clave de ella. Entorno: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'La clave JSON de esa cuenta de servicio, donde no hay `gcloud`, como en CI. Entorno: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'La ruta del archivo `.p8` de la clave de API de App Store Connect con la que `crossbind app store --send` y `crossbind app release` acceden a App Store Connect, las subidas llegan allí en lugar de usar la cuenta de Xcode, y Apple notariza una app de macOS. `crossbind config set` guarda la ruta completa, y nunca el texto de la propia clave. Entorno: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'El ID de la clave, que indica el nombre del archivo cuando es el `AuthKey_<key id>.p8` de App Store Connect, y el ID del emisor que App Store Connect muestra encima de sus claves. Entorno: `CROSSBIND_APPLE_API_KEY_ID` y `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk local, 34 o posterior, para las compilaciones WASI con `RUNNER=LOCAL`. Entorno: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefijo de registro desde el que descargar las imágenes fijadas; el digest de la versión se mantiene. Entorno: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Una imagen que usar en lugar de la fijada. Sin el digest de la versión, las compilaciones dejan de ser reproducibles. Entorno: `CROSSBIND_IMAGE_WEB` y similares.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Los tokens de ejecutor no son claves: `CROSSBIND_TOKEN` y `CROSSBIND_TOKEN_<IMAGE>` solo vienen del entorno.',
};
