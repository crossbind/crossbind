// The guide's "Apps" page (src/guide/pages/apps.js) in Italian, keyed by its English.
export default {
    Overview: 'Panoramica',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Trasforma una pagina in un’app per macOS, Linux, Windows, iOS e Android, con o senza codice nativo, e senza Node.js né un motore di browser al suo interno.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind trasforma una pagina in un’app per macOS, Linux, Windows, iOS e Android, con o senza codice nativo. La pagina gira nella webview di sistema; il C++ o il Rust che importa gira in modo nativo nel processo dell’app stessa, senza Node.js e senza un proprio motore di browser.',
    Setup: 'Configurazione',
    'Start from the template:': 'Parti dal template:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Oppure, in un progetto esistente, installa l’host dell’app, elencalo come `app()` in `extensions` e imposta l’ambiente di esecuzione su `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Mantieni `crossbind()` nella configurazione dello strumento. Un `vite build` diretto compila il sito web. `crossbind build` chiede prima la pagina allo strumento, poi compila l’app. Metti un comando personalizzato in `page`, per esempio `page: ['node', 'build.mjs']`. Usa cartelle separate per la pagina e per l’app. Il tuo script gestisce qualsiasi pulizia prima di avviare il bundler.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Ogni chiamata, ogni `new` e ogni lettura di proprietà restituisce una Promise, come in un [worker](/guide/threads/) del browser. Un oggetto vive nel processo dell’app finché la pagina ne tiene l’handle, e un errore mantiene i suoi campi, come `code`.',
    'Develop and build': 'Sviluppare e compilare',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Apre l’app di questa macchina sul server di sviluppo dello strumento, o su quello di crossbind per Rollup, Rolldown e un comando `page` personalizzato, che non ne hanno uno. Modificare la pagina la ricarica; modificare il codice nativo ricompila l’app e la riapre. La console della pagina viene mostrata nel terminale.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Scrive l’app e ciò che la installa: `release/<name>.app`, per impostazione predefinita sia per Apple silicon sia per Intel, firmata ad hoc o con un [Developer ID](/reference/app/installers/#signing-a-macos-app), e il suo `.dmg` su macOS; una cartella, il suo `.tar.gz` e il suo `.deb` su Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'L’app Linux per x64 e arm64, anche da un Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'L’app Windows per x64 e arm64, ciascuna con il suo `.zip` e il suo `-setup.exe`, anche da un Mac o da Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Apre l’app nel Simulator iOS sul server di sviluppo: quello avviato, altrimenti un iPhone con l’iOS più recente.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Apre l’app sull’iPhone o sull’iPad collegato, firmata da Xcode per il team dell’app (va bene anche un Personal Team gratuito). Con più dispositivi collegati, `--device <name>` ne sceglie uno in base al nome o all’UDID. Il telefono raggiunge il server di sviluppo tramite il cavo, oppure attraverso la rete locale quando è abbinato in quel modo.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Scrive il progetto Xcode dell’app, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Installa l’app sul dispositivo o sull’emulatore Android collegato e la apre sul server di sviluppo. crossbind non avvia alcun emulatore: avviane uno, oppure collega un telefono con il debug USB attivo; con più dispositivi collegati, imposta `ANDROID_SERIAL`. Su un Mac con Apple silicon la sua immagine di build amd64 viene eseguita in emulazione, quindi l’app impiega un po’ a riaprirsi dopo una modifica al codice nativo.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Scrive il progetto Gradle dell’app e il suo `.apk` di release, per arm64-v8a e x86_64, e un `.aab` con una chiave di caricamento.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Scrive il pacchetto dell’app per Android TV, purché `androidTV({ banner })` dell’[estensione Android TV](/reference/config/crossbind-config/#android-tv) sia tra le estensioni.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Compila il progetto scritto da `crossbind build -p ios` o `-p android` e apre l’app nel Simulator iOS, su un iPhone o un iPad con `-a device` o sul dispositivo Android collegato, con la sua pagina e senza server di sviluppo. La console della pagina viene mostrata nel terminale.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Il template ha uno script npm per ciascuno: `npm run dev`, `npm run build:windows`, `npm run dev:android` e così via. Le app macOS si compilano con gli strumenti da riga di comando di Xcode, le app iOS con Xcode. Le app Linux, Windows e Android si compilano nelle immagini Docker di crossbind su questa macchina, con il runner predefinito o con `RUNNER=docker-exec`; un runner [remoto](/guide/remote-builds/) o locale non può compilarle.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Un’app Android raggiunge il dispositivo tramite lo strumento `adb` di questa macchina, che crossbind non installa: `brew install --cask android-platform-tools` su macOS, `sudo apt install adb` su Debian e Ubuntu, oppure quello di Android Studio. Un’app che il dispositivo ha già con un’altra chiave, come quella installata da Google Play, non può essere aggiornata: crossbind indica il comando `adb uninstall` che la rimuove, insieme ai suoi dati, e lascia a te la scelta di eseguirlo.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Per pubblicare anche un sito web, usa lo stesso punto di ingresso con il bundler. Usa `vite` per servire il sito web, `vite build` per compilarlo e `crossbind app dev` per l’app nativa. Passa gli argomenti dello strumento dopo `--`, come in `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Cosa fa l’app per la pagina',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La pagina importa le funzioni proprie dell’app da `@crossbind/extension-app/page`, e il C++ dell’app le raggiunge per nome con `invoke()` da `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**File:** finestre di apertura e di messaggio ovunque, finestre di salvataggio sul desktop, i percorsi dei file trascinati su una finestra desktop, con l’evento `drop`, e le cartelle dei dati, della cache e dei log dell’app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Dove gira:** `device` comunica alla pagina, al suo avvio, la piattaforma, l’architettura, se il dispositivo è un telefono, un tablet, un televisore o un desktop (`device.formFactor`), e la versione del sistema.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**La shell:** aprire un link nel browser predefinito, aprire un file nella sua app predefinita dove `shell({ openPath })` lo consente, mostrare un file nella sua cartella, spostarne uno nel cestino.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, un’icona nell’area di notifica e notifiche** sul desktop. I loro clic raggiungono la pagina come eventi, e così anche gli eventi emessi dal C++ dell’app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Link e istanza unica:** `app({ urlSchemes })` apre l’app dai suoi link, e `instance({ single: true })` passa un secondo avvio all’app in esecuzione.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Dispositivi:** la fotocamera, il microfono e la posizione raggiungono la pagina tramite le API del web stesso, una volta che `app({ permissions })` indica il motivo di ciascuno.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'Il [riferimento](/reference/js/app/#the-app-s-functions) elenca quale piattaforma ha cosa.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Un’estensione è un pacchetto che dà alla pagina altre funzioni dell’app. `crossbind add <package>` ne installa una e la elenca in `crossbind.config.js`; l’host dell’app ne incorpora il codice nativo.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Ogni estensione ha la parola chiave npm [crossbind-extension]({search}), anche quelle di crossbind, e crossbind non ha esaminato quelle pubblicate da altri. `{create} -- my-extension Extension` avvia una tua estensione. [Estensioni](/guide/using-extensions/) mostra come usarne e scriverne una, e [il catalogo]({catalog}) elenca quelle di crossbind.',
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
    'The Apple team that signs an iOS app.': 'Il team Apple che firma un’app iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Le opzioni di un’estensione vanno nella sua chiamata in `extensions`: `instance({ single: true })` limita un’app desktop a una sola istanza, `shell({ openPath: ['data', 'picked'] })` indica dove `shell.openPath` della pagina può aprire file, e `updater({ url, publicKey })` dove un’app desktop trova i suoi aggiornamenti.",
    Distribute: 'Distribuzione',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` scrive accanto a un’app desktop ciò che la installa, e `crossbind upload <store>` compila l’app e la invia ai tester di uno store: `app-store` ad App Store Connect e TestFlight, `google-play` a un canale di test di Google Play e `github` gli installer e l’aggiornamento di un’app desktop a una bozza di release GitHub; `crossbind release <store>` la rilascia poi a tutti. `crossbind add @crossbind/extension-<store>` aggiunge uno store all’app. Ognuno ha la sua pagina:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Installer e firma](/guide/installers/): l’immagine disco, il pacchetto Debian e il programma di installazione, e le chiavi che firmano un’app macOS o Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Aggiornamenti](/guide/updates/): un’app desktop che si aggiorna da sola e un’app di uno store che aggiorna la sua pagina, con aggiornamenti firmati solo dalla tua chiave.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) e [GitHub Releases](/guide/github-releases/): un comando ciascuno, dalla tua macchina o dalla CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): un’app Linux, prima ai suoi tester e poi a tutti.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): un’app Quest, prima in un canale di test privato e poi alla revisione di Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget e Microsoft Store](/guide/winget-microsoft-store/): entrambi prendono il programma di installazione Windows da una release GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Ogni store è un modulo di pubblicazione aggiunto da un’[estensione](/guide/using-extensions/); una tua estensione con lo stesso nome sostituisce quella di crossbind.',
    Size: 'Dimensioni',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'All’interno non c’è alcun motore di browser, quindi un’app resta piccola: vedi [le dimensioni dell’app di esempio](/guide/performance/#size).',
    Limits: 'Limiti',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Una pagina da uno strumento di build:** Vite, Rsbuild, Rspack, webpack, l’esportazione statica di Next.js, Rollup, Rolldown, esbuild o Bun. L’app porta con sé la sua pagina e non esegue alcun server, quindi una pagina renderizzata a ogni richiesta, come le route dinamiche di Next.js, non può esserlo: rendila renderizzata sul client, con i dati presi da un’API. Per mostrare un sito distribuito così com’è, aggiungi `@crossbind/extension-page-navigation`, elenca l’origine del sito in `pageNavigation({ load })` e aprilo con `location.href`; il sito non raggiunge nessuna delle funzioni dell’app, e uno store può rifiutare un’app che mostra soltanto un sito web ([Sicurezza](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 e Android 13** o versioni successive: iOS solo su arm64, Android su arm64-v8a e x86_64 con Android System WebView 116 o versioni successive. Un’app Android TV funziona a partire da Android 12, anche su armeabi-v7a a 32 bit.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** richiede un sistema glibc con WebKitGTK 4.1, versione 2.40 o successiva. **Windows** richiede WebView2 Runtime, incluso in Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Non tutto è ancora verificato ovunque:** la firma con un vero Developer ID e la notarizzazione, la firma Windows con un servizio di chiavi cloud, la compilazione su una macchina Windows e diverse funzioni desktop su Linux e Windows. Il [riferimento](/reference/app/limits/) elenca ciò che è ancora da verificare su ogni piattaforma.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) è il template: una pagina, C++ e una libreria precompilata, con uno script per ogni piattaforma. Riferimento completo: [Identità e finestra](/reference/app/window/) e le pagine che la seguono.',
    Apps: 'App',
    Extensions: 'Estensioni',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
