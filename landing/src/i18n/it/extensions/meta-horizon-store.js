// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Italian, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Invia un’app Android a un canale di test del Meta Horizon Store e pubblica per tutti ciò che hanno i tester.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Questo la installa con il gestore di pacchetti dell’app e la elenca nel `crossbind.config.js` dell’app:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` è l’App ID che la dashboard di Meta mostra in Development › API. `ageGroup` è `TEENS_AND_ADULTS`, `MIXED_AGES` o `CHILDREN`.',
    Use: 'Utilizzo',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Un caricamento compila l’APK, lo firma con la chiave di rilascio dell’app e lo mette in un canale di test: `alpha`, a meno che `--channel` non ne indichi un altro. Il testo in `store/meta-horizon-store/release_notes.txt` lo accompagna come note di rilascio. Un rilascio copia nello store, senza build, la build più recente dei canali di test. Invita anche il tuo account nel canale di test dalla dashboard: Meta ne mostra le build solo ai membri, e un rilascio deve poterle vedere.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Una nuova app passa alla revisione di Meta quando premi Submit for Review nella dashboard. Dopo l’approvazione di Meta, un rilascio arriva subito a tutti. La pagina dell’app, le sue immagini e un rilascio graduale si impostano solo nella dashboard. [La guida](/guide/meta-horizon-store/) percorre tutto, dalla verifica della tua organizzazione alla revisione.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Un caricamento esegue [`ovr-platform-util` di Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), dal PATH o da dove indica `crossbind config set OVR_PLATFORM_UTIL`. In un terminale chiede il token del tuo account, che la dashboard crea in Account › Account settings, e lo conserva nel portachiavi di sistema. La CI imposta `CROSSBIND_META_HORIZON_STORE_TOKEN`. Il programma di Meta riceve il token sulla riga di comando, dove gli altri utenti della macchina possono vederlo mentre è in esecuzione.',
    Platforms: 'Piattaforme',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Un’app Android, in una finestra con [`quest()`](/extensions/quest/) o con una scena VR.',
};
