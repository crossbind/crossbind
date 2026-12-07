// The guide's "Apps" page (src/guide/pages/apps.js) in Italian, keyed by its English.
export default {
    Apps: 'App',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        'Trasforma una pagina e il C++ o il Rust che importa in un’app per macOS, Linux, Windows, iOS e Android, senza Node.js e senza un motore di browser al suo interno.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind trasforma una pagina e il codice nativo che importa in un’app per macOS, Linux, Windows, iOS e Android. La pagina gira nella webview di sistema; il C++ e il Rust girano in modo nativo nel processo dell’app stessa, senza Node.js e senza un proprio motore di browser.',
    Setup: 'Configurazione',
    'Start from the template:': 'Parti dal template:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Oppure, in un progetto esistente, installa l’host dell’app, elencalo come `app()` in `extensions` e imposta l’ambiente di esecuzione su `app`:',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        'La configurazione dello strumento contiene [`crossbind()`](/guide/bundler-plugins/), come per il browser, e `crossbind app` esegue quello strumento: Vite, Rsbuild, Rspack, webpack, Next.js (la sua esportazione statica), Rollup o Rolldown. Uno script esbuild o Bun, che nessun file di configurazione mostra, viene eseguito come lo indica `app({ build })` in `crossbind.config.js`. Il C++ va in `src/native`, e la pagina importa i suoi file di intestazione (header) come fa una pagina web:',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Ogni chiamata, ogni `new` e ogni lettura di proprietà restituisce una Promise, come in un [worker](/guide/threading/) del browser. Un oggetto vive nel processo dell’app finché la pagina ne tiene l’handle, e un errore mantiene i suoi campi, come `code`.',
    'Develop and build': 'Sviluppare e compilare',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Apre l’app di questa macchina sul server di sviluppo dello strumento, o su quello di crossbind per Rollup, Rolldown e un comando `app({ build })`, che non ne hanno uno. Modificare la pagina la ricarica; modificare il codice nativo ricompila l’app e la riapre. La console della pagina viene mostrata nel terminale.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Scrive l’app e ciò che la installa: `dist/<name>.app` e il suo `.dmg` su macOS; una cartella, il suo `.tar.gz` e il suo `.deb` su Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'L’app Linux per x64 e arm64, anche da un Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'L’app Windows per x64 e arm64, ciascuna con il suo `.zip` e il suo `-setup.exe`, anche da un Mac o da Linux.',
    'Opens the app in the iOS Simulator on the dev server.': 'Apre l’app nel Simulator iOS sul server di sviluppo.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        'Apre l’app sull’iPhone o sull’iPad collegato, firmata da Xcode per il team dell’app (va bene anche un Personal Team gratuito). Il telefono raggiunge il server di sviluppo tramite il cavo.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.": 'Scrive il progetto Xcode dell’app, `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        'Installa l’app sul dispositivo o sull’emulatore Android collegato e la apre sul server di sviluppo.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        'Scrive il progetto Gradle dell’app e il suo `.apk` di release, e un `.aab` con una chiave di caricamento.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Il template ha uno script npm per ciascuno: `npm run dev`, `npm run build:windows`, `npm run dev:android` e così via. Le app macOS si compilano con gli strumenti da riga di comando di Xcode, le app iOS con Xcode. Le app Linux, Windows e Android si compilano nelle immagini Docker di crossbind su questa macchina, con il runner predefinito o con `RUNNER=DOCKER_EXEC`; un runner [remoto](/guide/remote-builds/) o locale non può compilarle.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        'Un progetto può essere anche una pagina web. Lascia `target.runtimeEnv` fuori da `crossbind.config.js` ed elenca una build WebAssembly di ogni dipendenza: `crossbind app build` crea allora l’app, e la build propria dello strumento, come `vite build`, la pagina web. `process.env.CROSSBIND_APP_PLATFORM` le distingue: non è definito sul web, quindi la build web esclude il codice delle app.',
    'What the app does for the page': 'Cosa fa l’app per la pagina',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La pagina importa le funzioni proprie dell’app da `crossbind/app`, e il C++ dell’app le raggiunge per nome con `invoke()` da `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**File:** finestre di apertura e di messaggio ovunque, finestre di salvataggio sul desktop, e le cartelle dei dati, della cache e dei log dell’app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**Dove gira:** `device` comunica alla pagina, al suo avvio, la piattaforma, l’architettura, se il dispositivo è un telefono, un tablet o un desktop, e la versione del sistema.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**La shell:** aprire un link nel browser predefinito, aprire un file nella sua app predefinita dove `shell({ openPath })` lo consente, mostrare un file nella sua cartella, spostarne uno nel cestino.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, un’icona nell’area di notifica e notifiche** sul desktop. I loro clic raggiungono la pagina come eventi, e così anche gli eventi emessi dal C++ dell’app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Link e istanza unica:** `app({ urlSchemes })` apre l’app dai suoi link, e `instance({ single: true })` passa un secondo avvio all’app in esecuzione.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Dispositivi:** la fotocamera, il microfono e la posizione raggiungono la pagina tramite le API del web stesso, una volta che `app({ permissions })` indica il motivo di ciascuno.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        'Il [riferimento](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) elenca quale piattaforma ha cosa.',
    Extensions: 'Estensioni',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Un’estensione è un pacchetto che dà alla pagina altre funzioni dell’app. `crossbind add <package>` ne installa una e la elenca in `crossbind.config.js`; l’host dell’app ne incorpora il codice nativo.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Ogni estensione ha la parola chiave npm [crossbind-extension]({search}), anche quelle di crossbind, e crossbind non ha esaminato quelle pubblicate da altri. `{create} -- my-extension Extension` avvia una tua estensione. [Estensioni](/guide/extensions/) mostra come usarne e scriverne una, e [il catalogo]({catalog}) elenca quelle di crossbind.',
    Configuration: 'Configurazione',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Le opzioni di `app()` in `crossbind.config.js` descrivono l’app. Ognuna è facoltativa:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Il nome che l’app mostra: il titolo della sua finestra, i suoi menu, l’etichetta sotto la sua icona.',
    'The bundle id on Apple platforms, the application id on Android.':
        'L’ID bundle sulle piattaforme Apple, l’ID applicazione su Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Un PNG quadrato, idealmente 1024 × 1024, trasformato nell’icona di ogni piattaforma.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Le dimensioni e i limiti della prima finestra desktop, `resizable`, `fullscreen` e `titleBar` (che su macOS stende la pagina sotto i pulsanti della barra del titolo), e il `backgroundColor` di ogni finestra.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'La categoria in cui i menu di macOS e Linux elencano l’app, e la riga che mostra il suo pannello Informazioni.',
    'The schemes whose links open the app.': 'Gli schemi i cui link aprono l’app.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Il motivo che l’app indica per la fotocamera, il microfono e la posizione.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Le opzioni di un’estensione vanno nella sua chiamata in `extensions`: `instance({ single: true })` limita un’app desktop a una sola istanza, `shell({ openPath: ['data', 'picked'] })` indica dove `shell.openPath` della pagina può aprire file, e `updater({ url, publicKey })` dove un’app desktop trova i suoi aggiornamenti.",
    'The Apple team that signs an iOS app.': 'Il team Apple che firma un’app iOS.',
    Distribute: 'Distribuzione',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build` scrive accanto a un’app desktop ciò che la installa, e `crossbind app upload <store>` compila l’app e la invia ai tester di uno store: `app-store` ad App Store Connect e TestFlight, `google-play` a un canale di test di Google Play e `github` gli installer e l’aggiornamento di un’app desktop a una bozza di release GitHub; `crossbind app release <store>` la rilascia poi a tutti. `crossbind add @crossbind/extension-<store>` aggiunge uno store all’app. Ognuno ha la sua pagina:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Installer e firma](/guide/installers/): l’immagine disco, il pacchetto Debian e il programma di installazione, e le chiavi che firmano un’app macOS o Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Aggiornamenti](/guide/updates/): un’app desktop che si aggiorna da sola, con aggiornamenti firmati solo dalla tua chiave.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) e [GitHub Releases](/guide/github-releases/): un comando ciascuno, dalla tua macchina o dalla CI.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget e Microsoft Store](/guide/winget-microsoft-store/): entrambi prendono il programma di installazione Windows da una release GitHub.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Ogni store è un modulo di pubblicazione aggiunto da un’[estensione](/guide/extensions/); una tua estensione con lo stesso nome sostituisce quella di crossbind.',
    Size: 'Dimensioni',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'All’interno non c’è alcun motore di browser, quindi un’app resta piccola: vedi [le dimensioni dell’app di esempio](/guide/performance/#size).',
    Limits: 'Limiti',
    '**Vite** for the page.': '**Vite** per la pagina.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1 e Android 13** o versioni successive: iOS solo su arm64, Android su arm64-v8a e x86_64 con Android System WebView 116 o versioni successive.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** richiede un sistema glibc con WebKitGTK 4.1, versione 2.40 o successiva. **Windows** richiede WebView2 Runtime, incluso in Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**Non tutto è ancora verificato ovunque:** la firma con un vero Developer ID e la notarizzazione, la firma Windows con un servizio di chiavi cloud, la compilazione su una macchina Windows e diverse funzioni desktop su Linux e Windows. Il [riferimento](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) elenca ciò che è ancora da verificare su ogni piattaforma.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) è il template: una pagina, C++ e una libreria precompilata, con uno script per ogni piattaforma. Riferimento completo: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
