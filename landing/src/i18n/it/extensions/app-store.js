// The app-store extension's page, its README (extensions/app-store/README.md), in Italian, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Carica un’app iOS o macOS su App Store Connect, per TestFlight e App Review.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Questo la installa con il gestore di pacchetti dell’app e la elenca nel `crossbind.config.js` dell’app:',
    Use: 'Utilizzo',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '`-p` indica le piattaforme che un caricamento invia: `ios`, `macos` o `ios,macos` per entrambe. Senza `-p` sono quelle indicate in `crossbind.config.js`, dove `host` su un Mac è solo macOS. `crossbind store` elenca ciò che accettano solo i siti di Apple, e `crossbind store app-store --send` invia solo la scheda in `store/app-store`, senza build, nella versione con il numero di `package.json`, tramite la chiave API di App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** il caricamento compila l’app con il numero di build successivo, la archivia e la carica su App Store Connect, il cui TestFlight la consegna ai tester.',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** il caricamento compila l’app nell’App Sandbox, con un updater per la sola pagina e per macOS 13 o versioni successive, e Xcode la esporta nel record dell’app iOS, come acquisto universale. L’account di Xcode o una chiave Admin firma l’app e il suo pacchetto di installazione nel cloud, così non crei alcun certificato a mano.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Un rilascio consegna la versione ad App Review, senza build, con la sua build più recente che hanno i tester di TestFlight e la scheda in `store/app-store`: i suoi screenshot `APP_DESKTOP` vanno con la versione macOS, gli altri con quella iOS. `--rollout` rilascia ciò che App Review approva per fasi in 7 giorni.',
    Platforms: 'Piattaforme',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Un’app iOS, compilata su un Mac con Xcode, e un’app macOS, compilata e caricata su macOS.',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        '[La guida](/guide/app-store/#needs) riporta ciò che serve prima della build e come chiede ciò che manca, e la sua sezione [Mac App Store](/guide/app-store/#mac-app-store) cosa cambia l’App Sandbox.',
};
