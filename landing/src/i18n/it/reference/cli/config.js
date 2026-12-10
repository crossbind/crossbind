// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Italian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Legge e scrive le impostazioni della macchina in ~/.crossbind/config.json, ed elenca ogni chiave.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` legge e scrive le impostazioni di questa macchina, in `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Stampa il valore e il valore predefinito di `<key>` e di ogni chiave il cui nome lo contiene.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Imposta una chiave in `~/.crossbind/config.json`. Una chiave sconosciuta viene rifiutata.',
    'Removes a key, so its default applies again.':
        'Rimuove una chiave, così torna a valere il suo valore predefinito.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Stampa le impostazioni della macchina (`system`, il valore predefinito). `all` aggiunge la configurazione risolta del progetto e `project` stampa solo quella, quindi entrambi richiedono un progetto.',
    'Lists every key with its description and default.':
        'Elenca ogni chiave con la sua descrizione e il suo valore predefinito.',
    'The keys:': 'Le chiavi:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Dove girano i passaggi della toolchain: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` o `REMOTE`. Variabile d’ambiente: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Indirizzi dei runner per `RUNNER=REMOTE`. Variabili d’ambiente: gli stessi nomi con il prefisso `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Il crossbind cloud dei comandi dell’account e delle build cloud. Variabile d’ambiente: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'Il team di sviluppo Xcode con cui firmano le build iOS.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'La chiave di caricamento di questa macchina, che firma la release di un’app Android e il suo bundle per Google Play, e il suo alias nel keystore; `crossbind app key upload` li imposta entrambi. Ambiente: `CROSSBIND_ANDROID_KEYSTORE` e `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'L’indirizzo e-mail dell’account di servizio con cui `crossbind app upload` carica su Google Play, tramite l’accesso `gcloud` di questa macchina, così non esiste alcuna sua chiave. Ambiente: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'La chiave JSON di quell’account di servizio, dove `gcloud` non c’è, come nella CI. Ambiente: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Il percorso del file `.p8` della chiave API di App Store Connect con cui `crossbind app store --send` e `crossbind app release` raggiungono App Store Connect, i caricamenti vi arrivano al posto dell’account di Xcode, e Apple notarizza un’app macOS. `crossbind config set` conserva il percorso completo, e mai il testo della chiave stessa. Ambiente: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'L’ID della chiave, che rivela il nome del file quando è quello di App Store Connect, `AuthKey_<key id>.p8`, e l’ID emittente che App Store Connect mostra sopra le sue chiavi. Ambiente: `CROSSBIND_APPLE_API_KEY_ID` e `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk locale, versione 34 o successiva, per le build WASI con `RUNNER=LOCAL`. Variabile d’ambiente: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefisso di registro da cui scaricare le immagini fissate; il digest della versione resta lo stesso. Variabile d’ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Un’immagine da usare al posto di quella fissata. Senza il digest della versione, le build non sono più riproducibili. Variabile d’ambiente: `CROSSBIND_IMAGE_WEB` e simili.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'I token dei runner non sono chiavi: `CROSSBIND_TOKEN` e `CROSSBIND_TOKEN_<IMAGE>` vengono solo dall’ambiente.',
};
