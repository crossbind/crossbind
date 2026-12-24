// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Italian, keyed by its
// English.
export default {
    'Your first App Store release': 'La tua prima pubblicazione sull’App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Porta una nuova app iOS o macOS dal primo caricamento fino ad App Review: che cosa decidere prima, che cosa invia crossbind, a che cosa rispondi tu e che cosa serve a chi la esamina.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Una prima pubblicazione ha passaggi che le successive non hanno, e alcuni puoi farli solo tu, in App Store Connect. Questa pagina li mette in ordine. La pagina [App Store](/guide/app-store/) contiene ogni comando, file e limite.',
    Step: 'Passaggio',
    'Who does it': 'Chi lo fa',
    '[Decide what stays](#decide): the app ID and the name':
        '[Decidere ciò che resta](#decide): l’ID dell’app e il nome',
    You: 'Tu',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Caricare una build](#upload) e creare l’app in App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind carica, tu compili un modulo',
    '[Write the store page](#store-page)': '[Scrivere la scheda dello store](#store-page)',
    'You write files, crossbind sends them': 'Tu scrivi i file, crossbind li invia',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Rispondere alle domande di App Store Connect](#questions): prezzo, privacy, diritti',
    'You, on its site': 'Tu, sul sito di Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Preparare App Review](#review): un account demo, delle note, una registrazione',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Provare la build di TestFlight](#try) come farà chi la esamina',
    'You, on a real device': 'Tu, su un dispositivo reale',
    '[Submit](#submit)': '[Inviare](#submit)',
    'crossbind, when you run the command': 'crossbind, quando esegui il comando',
    'Decide what stays': 'Decidere ciò che resta',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**L’ID dell’app**, `app({ id })`. App Store Connect lo conserva per sempre. Anche Sign in with Apple e i link che aprono la tua app dipendono da lui, quindi decidilo prima di configurarli. Usa un dominio tuo, al contrario: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Il nome nello store**, al massimo 30 caratteri. Nessun’altra app può averlo nella stessa lingua.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Il nome sotto l’icona**, `app({ name })`. iOS accorcia quello che non ci sta e può toglierne lo spazio. Guardalo su un telefono.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Poi confronta l’app con le [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Comincia da questi quattro punti:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'L’app è finita: niente demo, niente beta, niente testo segnaposto, niente link morti (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Un’app che permette di creare un account permette anche di eliminarlo, dentro l’app stessa (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Un’app in cui si accede con l’account di Google o di un’altra azienda offre anche un accesso che permette di nascondere il proprio indirizzo email, come Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'L’informativa sulla privacy ha un link nell’app, oltre che nella scheda dello store (5.1.1).',
    'Upload a build and create the app': 'Caricare una build e creare l’app',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Prima carica, perché è il caricamento a registrare l’ID dell’app presso Apple, e il modulo per una nuova app elenca solo quelli registrati:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Eseguilo in un terminale. Si ferma perché l’app manca e apre App Store Connect. Scegli **Apps › + › New App**, spunta iOS, e macOS se l’app va anche lì, e scegli l’ID della tua app come ID bundle. Lo SKU è un nome per il tuo archivio che nessun altro vede: va bene l’ID dell’app. Poi premi Invio nel terminale, e il caricamento prosegue senza compilare di nuovo.',
    'Write the store page': 'Scrivere la scheda dello store',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'La scheda è una cartella di file nel tuo progetto, `store/app-store` ([i suoi file](/guide/app-store/#listing)). Una prima pubblicazione richiede una descrizione, delle parole chiave, un indirizzo di assistenza, l’indirizzo dell’informativa sulla privacy, una categoria, la classificazione per età, una riga di copyright e degli screenshot.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Screenshot**: una serie per l’iPhone grande (`APP_IPHONE_67`), una per l’iPad da 13 pollici (`APP_IPAD_PRO_3GEN_129`) e una per il Mac (`APP_DESKTOP`). App Store Connect riduce quella dell’iPhone per i modelli più piccoli: le loro schede mostrano le immagini sbiadite, con 0 of 10, ed è normale. Mostra l’app in uso.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Copyright**: l’anno e la persona o l’azienda a cui appartiene l’app, come `2026 Example Ltd.` Il segno © lo aggiunge Apple.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Poi guarda la scheda in App Store Connect. Ciò che non ti piace, cambialo nei file e inviali di nuovo: l’invio successivo sostituisce ciò che scrivi lì. L’icona compare quando alla scheda è associata una build, e a questo pensa il rilascio.',
    "Answer App Store Connect's questions": 'Rispondere alle domande di App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple accetta queste risposte solo sul suo sito. crossbind non può vederle tutte, quindi scorri tu l’elenco:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: il prezzo, 0 per un’app gratuita, e i paesi.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: ogni tipo di dato che raccolgono l’app, il tuo server e il codice che usi. Poi premi **Publish**: le risposte soltanto salvate non contano.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: se l’app contiene o mostra contenuti di altri, e che hai il diritto di usarli.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: i contratti che Apple ti chiede di accettare, e se sei un operatore commerciale (trader) secondo il diritto dell’Unione europea. L’indirizzo, il telefono e l’email di un operatore commerciale compaiono lì nella scheda dello store.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: per la Cina continentale, se l’app genera contenuti con l’IA o richiede una valutazione di sicurezza. Una risposta mancante trattiene l’app soltanto lì ([pagina di Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, nella pagina della versione: se una versione approvata esce da sola o aspetta te. Da sola significa che nessuno te lo chiede di nuovo.',
    'Prepare App Review': 'Preparare App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'In Apple una persona apre l’app avendo soltanto ciò che invii. Apple respinge un invio a cui manca qualcosa ([il suo elenco](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Tutto va in `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**I tuoi contatti**, in `private.json`: nome, telefono ed email. Tieni questo file fuori da Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Un account demo**, anch’esso in `private.json`, se l’app ha un accesso. Deve funzionare ogni volta, su più dispositivi, fino alla fine dell’esame. Un codice inviato per email o SMS non arriva mai a chi esamina l’app, quindi dai a questo solo account un codice fisso e non tenerci nulla di valore.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Qualcosa da vedere**: metti in quell’account dei contenuti di esempio, abbastanza per arrivare a ogni funzione e a ogni permesso che l’app chiede.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Note**, in `notes.txt`: che cos’è l’app, come si accede, dove viene chiesto ogni permesso, quali servizi usa e su che cosa l’hai provata.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Una registrazione dello schermo**, in `attachments/`: un minuto che mostra l’uso principale e i permessi, una per iOS e una per macOS. Apple esige un video solo per un’app che richiede altro hardware, e girato con una videocamera. Per qualsiasi altra app una registrazione aiuta quando l’uso principale richiede più che aprirla. Controlla che non si vedano la tua posizione, i tuoi messaggi e le tue notifiche.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` invia anche questi. Se le app iOS e macOS sono diverse, dai a ciascuna [le proprie note e i propri file](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Provare la build di TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'La build di TestFlight è quella che verrà esaminata. Installala su un dispositivo reale, non in un simulatore, e segui le tue note riga per riga:',
    'Sign out, then sign in with the demo account.': 'Esci, poi accedi con l’account demo.',
    'Create a new account, and delete it.': 'Crea un nuovo account ed eliminalo.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Concedi ogni permesso, poi negalo: l’app dice che cosa manca e va avanti.',
    'Open every link of the store page and of the app.': 'Apri ogni link della scheda dello store e dell’app.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Un difetto trovato qui ti costa un caricamento. Lo stesso difetto costa un rifiuto se lo trova chi esamina l’app.',
    Submit: 'Inviare',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Il comando associa la build di TestFlight più recente, invia la scheda e consegna ogni versione ad App Review. Apple esamina iOS e macOS separatamente, quindi una può uscire prima dell’altra. Prima non chiede nulla: se un agente lavora per te, fagli aspettare il tuo via libera prima di questo comando.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Finché una versione è in attesa o in esame, la sua build e i suoi screenshot restano come sono, e così il nome, il sottotitolo, l’indirizzo dell’informativa sulla privacy, le categorie e la classificazione per età, che le due piattaforme condividono. Tieni acceso il tuo server e non toccare l’account demo né i suoi contenuti.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Per ritirarla, scegli **App Review** nella barra laterale di App Store Connect, poi l’invio, poi **Cancel Submission**. Un rilascio successivo fa ripartire l’esame da capo.',
    "After Apple's answer": 'Dopo la risposta di Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Approvata**: la versione esce da sola, o quando premi **Release This Version**. Metti in conto un giorno perché compaia in ogni paese. Poi disattiva il codice fisso dell’account demo e metti il link dello store sul tuo sito.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Respinta, ma a chi esaminava è sfuggito qualcosa**: rispondi con **Reply to App Review**, nella pagina App Review. Spiega dove toccare o allega una registrazione. Non serve una nuova build.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Respinta per un testo o un’immagine**: annulla l’invio, correggi i file ed esegui di nuovo `crossbind release app-store`.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Respinta per un difetto dell’app**: correggilo, annulla l’invio, carica una nuova build, provala e rilascia di nuovo. Il numero di versione può restare lo stesso: ogni caricamento prende il numero di build successivo.',
};
