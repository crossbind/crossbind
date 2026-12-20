// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Italian, keyed by its English.
export default {
    'Process bytes on a worker':
        'Elaborare byte in un thread di lavoro',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Imposta i limiti condivisi nella configurazione e ricompila l’app. L’estensione verifica tra un blocco e l’altro se è stato richiesto l’annullamento.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Attività native](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Scrivere un’estensione',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Dai a un’app una funzione nativa che manca al suo host, come pacchetto che qualsiasi app crossbind può elencare: la sua forma, i suoi passaggi e i suoi controlli.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Un’estensione aggiunge funzioni all’host di un’app, che la sua pagina chiama per nome su ogni piattaforma supportata dall’estensione. Scrivine una quando un’app ha bisogno di qualcosa del dispositivo, come gli appunti, un sensore o una finestra di dialogo di sistema, che l’API del web stessa non può fare nella webview di sistema, o fa peggio.',
    'What it is, and when': 'Cos’è, e quando',
    'An extension is a package that:': 'Un’estensione è un pacchetto che:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'aggiunge funzioni all’host di un’app, che la sua pagina chiama per nome, su ogni piattaforma che supporta;',
    'builds from sources it carries, with no download;': 'si compila dai sorgenti che porta con sé, senza download;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'controlla ogni opzione che la pagina passa, e rifiuta ciò che non accetta indicando come rimediare;',
    'has page-side checks that pass in an app on each of its platforms.':
        'ha controlli lato pagina che passano in un’app su ciascuna delle sue piattaforme.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Per il C o C++ che la pagina chiama come libreria, senza un host proprio, pubblica invece la libreria ([Pubblicazione dei pacchetti](/guide/publishing-a-library/)). Per il codice di una sola app, tieni l’estensione nel repository dell’app ed elencala nel suo `crossbind.config.js` con `root` uguale alla sua cartella, come farebbe un pacchetto. Per i pacchetti di un altro gestore di pacchetti, che un progetto dichiara e importa come fa con quelli di Conan, scrivi una sorgente di pacchetti, che non richiede alcuna app ([Sorgenti di pacchetti](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'Il pacchetto',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` crea un punto di partenza: `crossbind-extension-<name>`, con una funzione che ogni piattaforma compila da `native/<name>.cpp`, il modulo e i tipi della pagina e un README, con il nome del progetto.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'Confrontalo con l’[estensione clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) di crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Metti i sorgenti condivisi in `gives['app:part'].sources` e il codice di ogni piattaforma sotto il nome della piattaforma, per esempio `macos: { sources: ['native/darwin.mm'] }`. Sulle piattaforme in cui la parte non ha sorgenti, l’host la omette e le chiamate dalla pagina vengono rifiutate. Elenca le piattaforme supportate nel README.",
    Steps: 'Passaggi',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        'L’[API delle estensioni](/reference/extension-api/descriptor/) è il contratto completo; i passaggi sono l’ordine del lavoro:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Dagli un nome.** Lettere minuscole e cifre, iniziando con una lettera, con trattini in mezzo. Cerca prima su npm la parola chiave `crossbind-extension`, così due estensioni non prendono lo stesso nome, il che ferma un’app che le elenca entrambe: crossbind riserva `app`, `events`, `windows`, `crossbind` e i nomi che iniziano con `page-`, un nome uguale a un ruolo dell’host ferma la build, e uno uguale a un’estensione dell’host ne prende il posto. Dagli `contract: 13`, la versione del contratto per cui è scritta, e `roles` per ogni ruolo dell’host che assume.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Scrivi il C++ condiviso.** Il punto di ingresso registra ogni funzione come `<name>.<function>`, che l’app controlla all’avvio, controlla le opzioni e passa la chiamata al codice della piattaforma. Una funzione che attende, come una che legge un file, passa per `inBackground()`; una che chiama l’interfaccia utente della piattaforma passa per `onMainThread()`, che la esegue dopo ciò che è in attesa lì, oppure tramite il Java su Android. Ciò che l’estensione avvia mentre l’app è in esecuzione lo avvia in `onStart`, e ciò che conserva per una pagina lo rilascia in `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Scrivi ogni piattaforma.** Ciascuna risponde alla chiamata una volta, da qualsiasi thread. Un errore rifiuta la chiamata con `crossbind: ` seguito da ciò che è successo; una funzione non si limita mai a non fare nulla.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Dichiara i requisiti della piattaforma.** In `crossbind.extension.js`, metti le cartelle di include, i define e le impostazioni di piattaforma in `gives['app:part']`. Sotto `ios`, dichiara framework, entitlement, descrizioni d’uso, motivi di privacy ed eventuali target separati come i widget. Sotto `android`, elenca permessi, voci del manifest e risorse. La build genera i progetti nativi da queste impostazioni.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Scrivi il modulo e i tipi della pagina.** Ogni funzione controlla i suoi argomenti prima di chiamare `invoke`, così un tipo sbagliato fallisce subito, con il nome dell’estensione.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Provala in un’app.** Esegui `npm pack` nella cartella dell’estensione. Dall’app, esegui `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` con il percorso del tuo tarball, poi `crossbind build -o app -p macos`. Ripeti per ogni piattaforma che supporti. Se colleghi l’estensione durante lo sviluppo, tieni entrambi i pacchetti nello stesso workspace.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Verificala.** La pagina dell’app chiama ogni funzione e ne controlla la risposta, su ogni piattaforma: sul desktop con `crossbind app dev`, su iOS nel Simulator e su Android nell’emulatore. Le estensioni di crossbind hanno i loro controlli in `e2e/desktop-app/src/main.js`, come `checkClipboard`. Come crossbind verifica le proprie: [Test](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under ([Extension categories](/reference/extension-api/packaging/#categories)). Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Pubblica.** `npm publish` con la licenza del pacchetto come espressione SPDX, la parola chiave `crossbind-extension`, `crossbind` come dipendenza peer delle versioni con cui è stata verificata, e `crossbind.category` che indica la voce sotto cui la elenca la pagina Estensioni di crossbind.dev ([Categorie delle estensioni](/reference/extension-api/packaging/#categories)). Pubblica dalla CI con `npm publish --provenance`, o tramite un trusted publisher, per il contrassegno Provenance della pagina.',
    'Beyond functions': 'Oltre le funzioni',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Un’estensione accetta più delle chiamate, tramite lo stesso registro, ognuna con la sua sezione nell’API delle estensioni:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'Gli URL che la pagina carica, come fanno `<img>` e `<video>`: `registry.route()`, [Route](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'L’avanzamento prima di una risposta, e l’annullamento da parte della pagina: `call.send()`, `call.onCancel()`, [Messaggi, annullamenti e byte](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'Ciò che avvia mentre l’app è in esecuzione, le finestre e le pagine dell’app, il suo stato in primo piano, la chiusura e la riapertura: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [Il lato nativo](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Gli eventi che la pagina ascolta: `registry.events()`, [Il lato nativo](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Gli avvii, e i link, i file, le attività utente e le azioni rapide con cui il sistema apre l’app: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, con ciò che dichiara il descrittore, [Avvii e link](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Notifiche e push su iOS e macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifiche e push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'Le navigazioni, i download, i file trascinati, le finestre di dialogo, i permessi e gli input di file della pagina: gli hook del ruolo di ciascuno, che un’estensione assume da quelli dell’host con `roles`, [Le richieste della pagina](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'Ciò che fa una delle estensioni dell’host stesso, come la sua area di notifica: `roles`, [Le estensioni proprie dell’host](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'I file che l’app porta con sé per essa, come i modelli: `app:part.files`, `registry.files()`, [Cos’è un’estensione](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Uno store in cui l’app viene pubblicata, o ciò che installa un’app desktop: `publisher`, `installer`, [Moduli di pubblicazione](/reference/extension-api/publishers/#publishers), [Installer](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Un comando di `crossbind app`: `commands`, [Comandi](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Un widget, un’estensione di condivisione o un servizio di notifica di un’app iOS, e l’App Group che condivide con l’app: `ios.targets`, [Estensioni di app iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'Ciò che il sistema passa a un’app all’avvio raggiunge il proprietario indicato dal descrittore: uno schema, un tipo di file, un sito, il tipo di un’attività utente o un’azione rapida ha un solo proprietario, l’app o un’estensione, e un’estensione che ne dichiara uno chiama il suo hook. Ciò che l’host tiene per sé è elencato in [Cosa tiene l’host](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Prima di pubblicare',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Ogni opzione che la pagina passa viene controllata in C++ e nel modulo della pagina.',
    'Each call is answered once on every path, a failure as well.':
        'Ogni chiamata riceve una sola risposta su ogni percorso, anche in caso di errore.',
    "Nothing holds up the module's thread.": 'Nulla blocca il thread del modulo.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Nulla va oltre ciò che la pagina potrebbe fare da sé senza il consenso dell’app nelle opzioni dell’estensione.',
    'Each platform the README names has passed its page-side checks.':
        'Ogni piattaforma indicata nel README ha superato i suoi controlli lato pagina.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'Il pacchetto porta con sé i suoi sorgenti. Il campo `bundled` di `app:part` elenca il codice di terze parti distribuito con la parte.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'L’estensione indica il `contract` per cui è scritta, e `roles` per ogni ruolo dell’host che assume.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Ogni hook svolge il suo lavoro sul thread indicato dalla sua sezione, e inoltra ciò di cui la pagina deve essere informata tramite `registry.events()`, con `hold()` dove può arrivare prima che la pagina sia in ascolto, come accade con quello di un avvio.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Ogni schema, tipo di file, sito, tipo di attività utente e azione rapida che l’estensione possiede è nel suo descrittore, e l’hook che li riceve viene chiamato su ogni piattaforma su cui il sistema li passa.',
    'The files it carries are its own, inside its folder, with no link.':
        'I file che porta con sé sono suoi, dentro la sua cartella, senza collegamenti.',
};
