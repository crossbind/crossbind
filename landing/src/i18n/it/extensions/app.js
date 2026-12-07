// The app extension's page, its README (extensions/app/README.md), in Italian, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'L’host dell’app: la pagina di un progetto nella webview del sistema e i suoi binding nativi in Hermes, come app per macOS, Linux, Windows, iOS e Android.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Questo lo installa con il gestore di pacchetti dell’app ed elenca `app()` nel `crossbind.config.js` dell’app, le cui opzioni sono le impostazioni dell’app; `target: { runtimeEnv: 'app' }` rende il progetto un’app:",
    Use: 'Utilizzo',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` apre l’app sul server di sviluppo dello strumento, e `crossbind app build` la compila per questa macchina o per la piattaforma che `-p` nomina: un’app macOS, Linux o Windows, un progetto Xcode per iOS o un APK Android. La pagina importa `crossbind/app` per le funzioni e gli eventi propri dell’app.',
    Options: 'Opzioni',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` prende le impostazioni dell’app, tutte facoltative: il suo nome, ID, icona e finestra, i link e i file che la aprono, i motivi che fornisce per i dispositivi, i suoi installer e i suoi store. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) le descrive tutte.',
    Platforms: 'Piattaforme',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS e Android. Le sue estensioni, come `links` e `files`, arrivano con lui.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Include webview/webview (MIT), il `jsi.cpp` di JSI (MIT) e la licenza dell’SDK WebView2 (BSD-3-Clause) in `third_party/`; un’app collega Hermes (MIT), la release che pubblica React Native, compilata dal suo sorgente fissato su Linux e Windows.',
};
