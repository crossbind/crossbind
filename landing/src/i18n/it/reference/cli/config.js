// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Italian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Consulta le impostazioni della macchina dichiarate dalle estensioni di questo progetto.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Consulta le impostazioni della macchina dichiarate dalle estensioni di questo progetto. Fuori da un progetto sono disponibili solo le impostazioni integrate.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Usa `crossbind config set NAME value` per i valori ordinari. Per un secret, ometti il valore e inseriscilo quando richiesto. Il comando mostra dove è conservato un secret e tiene il suo valore fuori dall’elenco. Le impostazioni di tipo file accettano percorsi.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Imposta `CROSSBIND_` seguito dal nome per sostituire un’impostazione in questo processo. Per esempio, `CROSSBIND_RUNNER=cloud crossbind build` usa il runner del cloud. Le impostazioni ordinarie si trovano in `~/.crossbind/config.json`. I secret usano il portachiavi di sistema.',
    'Settings in an app with the store extensions': 'Impostazioni in un’app con le estensioni per gli store',
    'Where commands run (crossbind).': 'Dove vengono eseguiti i comandi (crossbind).',
    'The origin of the cloud service (cloud).': 'L’origine del servizio cloud (cloud).',
    'The cloud token for a CI build (cloud).': 'Il token del cloud per una build in CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'La chiave API di App Store Connect, un file .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Il suo ID, quando il suo file non si chiama AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'L’ID del suo emittente (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Il team Apple che firma un’app la cui configurazione non ne indica nessuno (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Il Developer ID con cui viene firmata un’app macOS fuori dall’App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Gli indirizzi dei tuoi server di build, separati da virgole (remote).',
    'One token per address, in the same order (remote).': 'Un token per indirizzo, nello stesso ordine (remote).',
    'The local WASI SDK folder (wasi).': 'La cartella locale del WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Il tipo di chiave che firma un’app Windows, come lo chiama jsign (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Il suo file, o il suo nome nel servizio di chiavi del cloud (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Il nome della chiave al suo interno (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'La sua password (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'La password della chiave stessa (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'I suoi certificati, quando la chiave ne è priva (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Il server che attesta quando è stato firmato un programma (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Il repository in cui vanno le release, come owner/name, quando non è quello di package.json (github).',
    "What writes to the repository's contents (github).": 'Ciò che scrive nei contenuti del repository (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'L’account di servizio che carica, indicato dalla sua email, il cui token viene ottenuto dal tuo accesso gcloud (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'La sua chiave JSON, quando nessun gcloud ha effettuato l’accesso (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Un suo token di accesso, come lo crea una CI (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'L’accesso del tuo account Google, creato da un caricamento in un terminale (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Il tenant dell’applicazione Entra ID che Partner Center conosce (microsoft-store).',
    'Its client id (microsoft-store).': 'Il suo ID client (microsoft-store).',
    'Its key (microsoft-store).': 'La sua chiave (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'L’accesso all’account Ubuntu One per cui è registrato uno snap, creato da un caricamento in un terminale (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Il token del tuo account Meta, che la sua dashboard crea e che un caricamento in un terminale chiede (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Il programma ovr-platform-util di Meta, con il suo percorso o il suo nome nel PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'La chiave che firma gli aggiornamenti di un’app (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'L’ID della chiave di accesso al bucket in cui vanno gli aggiornamenti della pagina (updater).',
    'The secret of that access key (updater).':
        'Il segreto di quella chiave di accesso (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Il keystore della chiave che firma un’app Android per uno store (android-key).',
    "The key's name in it (android-key).": 'Il nome della chiave al suo interno (android-key).',
    'Its password (android-key).': 'La sua password (android-key).',
    "The key's own password, where it has one (android-key).":
        'La password della chiave stessa, se ne ha una (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Il programma dell’editor di Godot, come `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, come `/Applications/MetaXRSimulator.app` (openxr).',
};
