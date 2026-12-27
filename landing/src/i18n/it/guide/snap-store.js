// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Italian, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Pubblica un’app Linux nello Snap Store con un solo comando, prima per i suoi tester e poi per tutti, con la sua pagina conservata in file.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` compila gli snap dell’app Linux, x64 e arm64, e li mette a disposizione dei tester di un canale dello Snap Store, `edge` a meno che tu non ne indichi un altro; `crossbind release snap-store -p linux` li pubblica poi per tutti.',
    'What it needs': 'Cosa serve',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Entrambe le estensioni: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` le installa e le elenca.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Il nome dello snap, registrato per il tuo account nella [pagina dello Store](https://dashboard.snapcraft.io/register-snap/). È il `name` di `crossbind.config.js`, in minuscolo e con un trattino al posto di ogni trattino basso e punto.',
    'A [sign-in](#sign-in) to that account.': 'Un [accesso](#sign-in) a quell’account.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Il caricamento verifica tutto questo prima della build, e `crossbind store snap-store` lo elenca in qualsiasi momento, insieme a ciò che ogni canale contiene ora.',
    'Signing in': 'Accedere',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Lo Snap Store accetta caricamenti da un account Ubuntu One. Il primo caricamento in un terminale ti fa accedere all’account nel browser, sulla pagina di Ubuntu One, quindi crossbind non vede mai la tua password. Il browser deve girare sulla stessa macchina. Il portachiavi di sistema conserva l’accesso, che dura un anno; `crossbind config delete SNAP_STORE_CREDENTIALS` lo rimuove.',
    'Channels and rollouts': 'Canali e rilasci graduali',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Il canale di test in cui un caricamento mette gli snap: `edge`, `beta` o `candidate`. Una versione preliminare, come `1.2.3-beta.1`, va solo in `edge` e `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'I tester ottengono l’app con `sudo snap install <name> --edge`. Lo Store controlla ogni snap, e una persona può esaminare il primo e quelli con un nuovo permesso: il caricamento lo segnala, e lo snap esce nel suo canale una volta approvato.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` invia prima la [pagina](#page), poi mette in `stable`, senza build, gli snap più recenti dei canali di test. `--rollout 10` li dà prima a quella percentuale dei dispositivi, e un rilascio con un `--rollout` più alto, o senza, la aumenta.',
    "The app's page": 'La pagina dell’app',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Il primo snap porta nella pagina il suo titolo, il suo riepilogo e la sua descrizione. Un rilascio o `crossbind store snap-store --send` aggiunge l’icona dell’app se la pagina non ne ha una. `store/snap-store` contiene il resto, in una sola lingua, perché lo Snap Store mostra una pagina in una lingua sola:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` invia ciò che differisce dalla pagina dello Store, e lo invia anche un rilascio. Ciò che la cartella omette resta come lo ha lo Store. Le immagini sono PNG o JPEG, e una che lo Store rifiuterebbe ferma il comando prima di qualsiasi invio.',
    Permissions: 'Permessi',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'L’utente attiva la fotocamera e il microfono di uno snap, come spiega [`snap()`](/extensions/snap/#permissions). I revisori dello Store possono attivarne uno fin dall’inizio per un’app che ne ha bisogno: chiedilo nel [forum dello Store](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Dalla CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'La CI non chiede nulla, quindi prende l’accesso da `CROSSBIND_SNAP_STORE_CREDENTIALS`, un secret che contiene ciò che stampa questo comando di snapcraft, lo strumento di Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Gli snap si compilano nell’immagine linux di crossbind, quindi li carica qualsiasi runner Linux con Docker. Un rilascio non compila nulla e funziona ovunque.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'L’estensione [snap-store](/extensions/snap-store/) è questo modulo di pubblicazione; una tua estensione con lo stesso nome la sostituisce ([Estensioni](/guide/using-extensions/#replace)). Riferimento completo: [Store](/reference/app/stores/).',
};
