// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Italian, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Pubblica un’app Quest nel Meta Horizon Store, dalla verifica della tua organizzazione e da un canale di test privato fino alla revisione di Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` compila l’APK dell’app e lo mette in un canale di test privato del Meta Horizon Store. `crossbind release meta-horizon-store -p android` copia la build testata nel canale proprio dello store, senza una nuova build. Meta esamina una nuova app prima che arrivi a tutti.',
    'What it needs': 'Cosa serve',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'L’estensione dello store: `crossbind add @crossbind/extension-meta-horizon-store` la installa e la elenca. Un’app in una finestra richiede anche [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Un’app nella [dashboard di Meta](https://developers.meta.com/vr/manage/). Il suo App ID si trova in **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[`ovr-platform-util` di Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), il programma che invia la build.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Una [chiave di rilascio](/guide/google-play/#upload-key). Conservane una copia insieme alla password: Meta accetta ogni aggiornamento solo se [firmato con la chiave della prima build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` dice a chi è destinata l’app: `TEENS_AND_ADULTS`, `MIXED_AGES` o `CHILDREN`. Se il programma non è nel `PATH`, indica dove si trova:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` elenca in qualsiasi momento ciò che resta da fare, insieme a ciò che ogni canale contiene ora.',
    'Verifying your organization': 'Verificare la tua organizzazione',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta non pubblica app di [un’organizzazione che non ha verificato](https://developers.meta.com/vr/resources/publish-organization-verification/), quindi comincia da qui. Se non hai un’impresa registrata, rispondi **No / I'm not sure** quando la dashboard lo chiede. La [verifica dell’amministratore](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) controlla allora il tuo documento d’identità con foto:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Il nome e la data di nascita del tuo account Meta devono corrispondere al documento. Correggili prima: la data può cambiare quattro volte in tutto, a una settimana di distanza.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Tieni a portata di mano il documento stesso, cioè passaporto, patente o carta d’identità, e un telefono con fotocamera.',
    'The token': 'Il token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta accetta le build con il token del tuo account. Creane uno nella dashboard in **Account › Account settings › Get Oculus platform utility token**. Il primo caricamento in un terminale lo chiede e il portachiavi di sistema lo conserva; `crossbind config delete META_HORIZON_STORE_TOKEN` lo rimuove. Il programma di Meta riceve il token sulla riga di comando, dove gli altri utenti della macchina possono vederlo mentre è in esecuzione.',
    'Testing on a headset': 'Provare su un visore',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Il canale di test in cui un caricamento mette la build: `alpha`, `beta`, `rc` o uno tuo.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Il testo di `store/meta-horizon-store/release_notes.txt` accompagna la build come note di rilascio. Poi:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'In **Release Channels**, nella dashboard, invita per e-mail chi testa l’app. Invita anche il tuo account e accetta l’invito: Meta mostra un canale solo ai suoi membri, anche se l’app è tua, e un rilascio deve poterne vedere le build.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Aspetta che Meta abbia controllato la build. I risultati sono nella pagina della build, nella dashboard.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Rimuovi l’app dal visore se ce l’ha messa `crossbind app open`. Quella build ha un’altra chiave, quindi quella dello store non si installa sopra. Con lei se ne vanno anche i suoi dati.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Installa l’app dallo store con l’account invitato e provala tutta, con i controller e con le mani.',
    "The app's page": 'La pagina dell’app',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta accetta la pagina solo nella sua dashboard, nell’invio dell’app, quindi crossbind non ne invia nulla. Il nome può avere 40 caratteri, la descrizione breve 500 e quella lunga 1500. Prepara queste immagini in PNG ([le regole di Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Immagine dello store',
    Pixels: 'Pixel',
    'Hero cover': 'Copertina principale (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Copertina orizzontale',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Copertina quadrata',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Copertina verticale',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Icona',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, trasparente',
    'at most 9000 × 1440': 'al massimo 9000 × 1440',
    'Five screenshots': 'Cinque screenshot',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Le copertine riportano il titolo dell’app, lontano dai bordi. Gli screenshot mostrano cinque scene diverse dell’app così com’è, senza testo o cornici aggiunti. Altre due parti dell’invio:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Classificazione per età**: Un’app che un altro store ha già classificato può [usare lo stesso certificato IARC](https://developers.meta.com/vr/policy/app-policies/), se contenuto e funzionalità sono gli stessi. La Play Console ne mostra il numero in **App content › Content rating**. Senza certificato, la dashboard apre il questionario IARC, che è gratuito.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Uso dei dati**: Solo un’app che ottiene dati degli utenti tramite il Platform SDK di Meta ha bisogno di un [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'La revisione di Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** resta disattivato finché il canale Production non ha una build. Copia lì quella che hanno i tuoi tester:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Per una nuova app, [non esce ancora nulla](https://developers.meta.com/vr/resources/publish-release-channels/). Compila prima il resto dell’invio:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Perché l’app ha bisogno di ogni autorizzazione che la dashboard elenca, come la fotocamera, il microfono o la posizione. Indica la funzionalità che la usa.',
    'Whether the app shows ads.': 'Se l’app mostra pubblicità.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Per un’app con accesso, un account di test con qualcosa da vedere al suo interno. Creane uno solo per la revisione, perché chi esamina l’app potrebbe eliminarlo.',
    "A contact address you read: Meta's questions go there.":
        'Un indirizzo di contatto che leggi: le domande di Meta arrivano lì.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Poi premi **Submit for Review**, [almeno due settimane](https://developers.meta.com/vr/resources/publish-submit/) prima del giorno in cui l’app deve uscire. La data di uscita la imposti dopo che Meta ha approvato l’app.',
    Updates: 'Aggiornamenti',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Dopo che Meta ha approvato l’app, `crossbind release meta-horizon-store` dà subito a tutti la build testata più recente. Per cominciare con una parte degli utenti, imposta un [rilascio graduale](https://developers.meta.com/vr/resources/publish-phased-releases/) nella dashboard: il comando non accetta `--rollout`.',
    'From CI': 'Dalla CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'La CI non chiede nulla, quindi prende il token da `CROSSBIND_META_HORIZON_STORE_TOKEN`, un segreto. Il programma di Meta deve trovarsi lì nel `PATH`. La chiave di rilascio si fornisce come per [Google Play](/guide/google-play/#ci). Meta definisce sperimentale il suo programma per Linux.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'L’estensione [meta-horizon-store](/extensions/meta-horizon-store/) è questo modulo di pubblicazione; una tua estensione con lo stesso nome la sostituisce ([Estensioni](/guide/using-extensions/#replace)). Riferimento completo: [Store](/reference/app/stores/).',
};
